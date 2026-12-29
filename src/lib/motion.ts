/**
 * Quiet entrance animations for everything below the opening of a page.
 * Only parts that are still below the screen wait to be shown, so nothing flashes and nothing is lost without JavaScript.
 */
const parts = '.reveal, main h2, main .card, main .frame, main [data-services] > li, main .hairs > li';
const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';

export function startMotion(root: ParentNode) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {};
  const waiting = new Set<HTMLElement>();
  const show = (el: HTMLElement, turn = 0) => {
    if (!waiting.delete(el)) return;
    el.classList.remove('waiting');
    const photo = el.matches('.frame') || el.querySelector(':scope > .frame');
    const time = { duration: photo ? 1300 : 1000, easing: ease, delay: Math.min(turn, 5) * 90, fill: 'backwards' as const };
    if (photo) el.animate([{ opacity: 0, clipPath: 'inset(14% 5% 0 5% round 1.5rem)', translate: '0 36px' }, { opacity: 1, clipPath: 'inset(0 0 0 0 round 1rem)', translate: '0 0' }], time);
    else el.animate([{ opacity: 0, translate: el.matches('h2') ? '0 26px' : '0 40px' }, { opacity: 1, translate: '0 0' }], time);
  };
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0).forEach((e, i) => { seen.unobserve(e.target); show(e.target as HTMLElement, i); });
    // A row that scrolls sideways comes in as a whole, also the cards beyond its edge.
    for (const e of entries) if (e.isIntersecting) e.target.closest('[data-rail]')?.querySelectorAll<HTMLElement>('.waiting').forEach((el, i) => { if (el.matches('h2')) return; seen.unobserve(el); show(el, i + 1); });
  }, { rootMargin: '0px 0px -7% 0px' });
  const all = [...root.querySelectorAll<HTMLElement>(parts)];
  for (const el of all) {
    if (el.closest('[data-hero], dialog, form') || el.parentElement!.closest(parts)) continue;
    const box = el.getBoundingClientRect();
    if (!box.height || box.top < innerHeight * 0.93) continue;
    waiting.add(el);
    el.classList.add('waiting');
    seen.observe(el);
  }
  const showAll = () => { for (const el of [...waiting]) show(el); };
  addEventListener('beforeprint', showAll);
  return () => { seen.disconnect(); removeEventListener('beforeprint', showAll); for (const el of waiting) el.classList.remove('waiting'); };
}
