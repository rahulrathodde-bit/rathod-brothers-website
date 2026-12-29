/**
 * Behaviour of the home page below its opening: rows with arrows and dots, saved places, and the example chats.
 * The server renders everything. Without this the rows still scroll by hand and the first chat is shown.
 */
const all = <E extends HTMLElement = HTMLElement>(root: ParentNode, q: string) => [...root.querySelectorAll<E>(q)];
const SAVED = 'rb-saved-places';

function saved(next?: string[]): string[] {
  try {
    if (next) localStorage.setItem(SAVED, JSON.stringify(next));
    const list: unknown = JSON.parse(localStorage.getItem(SAVED) ?? '[]');
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
  } catch {
    return next ?? []; // Private browsing can block storage. The page works without it.
  }
}

export function startHome(root: HTMLElement) {
  const stop = new AbortController();
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;

  for (const box of all(root, '[data-slider]')) {
    const row = box.querySelector<HTMLElement>('[data-track]')!, dots = box.querySelector<HTMLElement>('[data-dots]');
    const pages = () => Math.max(1, Math.ceil((row.scrollWidth - 8) / row.clientWidth));
    const at = () => (row.scrollLeft + row.clientWidth >= row.scrollWidth - 8 ? pages() - 1 : Math.round(row.scrollLeft / row.clientWidth));
    const mark = () => { if (dots) all(dots, 'button').forEach((b, i) => { if (i === at()) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
    const move = (way: number) => {
      const end = way > 0 ? row.scrollLeft + row.clientWidth >= row.scrollWidth - 8 : row.scrollLeft <= 8;
      row.scrollTo({ left: end ? (way > 0 ? 0 : row.scrollWidth) : row.scrollLeft + way * row.clientWidth * 0.8, behavior: smooth() });
    };
    const draw = () => {
      if (!dots || !row.clientWidth) return;
      const n = pages();
      dots.hidden = n < 2;
      dots.replaceChildren(...Array.from({ length: n }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `${dots.dataset.dots} ${i + 1}`);
        b.addEventListener('click', () => row.scrollTo({ left: i * row.clientWidth, behavior: smooth() }));
        return b;
      }));
      mark();
    };
    for (const b of all(box, '[data-move]')) b.addEventListener('click', () => move(Number(b.dataset.move)), { signal: stop.signal });
    row.addEventListener('scroll', mark, { signal: stop.signal, passive: true });
    const size = new ResizeObserver(draw);
    size.observe(row);
    stop.signal.addEventListener('abort', () => size.disconnect());
  }

  const bar = root.querySelector<HTMLElement>('[data-saved-bar]');
  const show = () => {
    const mine = saved(), buttons = all(root, '[data-save-place]');
    for (const b of buttons) b.setAttribute('aria-pressed', String(mine.includes(b.dataset.savePlace!)));
    if (!bar) return;
    const names = buttons.filter((b) => mine.includes(b.dataset.savePlace!)).map((b) => b.dataset.name!);
    bar.hidden = !names.length;
    bar.querySelector('[data-saved-names]')!.textContent = names.join(', ');
    const link = bar.querySelector('a')!;
    link.href = `${link.dataset.base}${encodeURIComponent(names.join(', '))}`;
  };
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-save-place], [data-case]');
    if (!b) return;
    if (b.dataset.savePlace) {
      const mine = saved(), slug = b.dataset.savePlace;
      saved(mine.includes(slug) ? mine.filter((x) => x !== slug) : [...mine, slug]);
      show();
    } else {
      for (const x of all(root, '[data-case]')) x.setAttribute('aria-pressed', String(x === b));
      for (const x of all(root, '[data-chat]')) x.hidden = x.dataset.chat !== b.dataset.case;
    }
  }, { signal: stop.signal });
  show();
  return () => stop.abort();
}
