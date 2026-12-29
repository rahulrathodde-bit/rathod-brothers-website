/**
 * Behaviour of the travel section and the holiday pages: tabs, filters, sorting, saved packages, comparison and the request panels.
 * The server renders every card. This only shows, hides and orders them, so nothing is lost without it.
 */
const all = <E extends HTMLElement = HTMLElement>(root: ParentNode, q: string) => [...root.querySelectorAll<E>(q)];
const SAVED = 'rb-saved-packages';
const FIND = 'rb-package-search';
type Control = HTMLInputElement | HTMLSelectElement;

function store(kind: 'localStorage' | 'sessionStorage', key: string, value?: string | null) {
  try {
    if (value === null) window[kind].removeItem(key);
    else if (value !== undefined) window[kind].setItem(key, value);
    return window[kind].getItem(key);
  } catch {
    return null; // Private browsing can block storage. The page works without it.
  }
}
const saved = () => new Set((store('localStorage', SAVED) ?? '').split(' ').filter(Boolean));

/** Applies the filters, the order and the page of one list. */
function apply(list: HTMLElement) {
  const wanted: Record<string, string[]> = {};
  for (const c of all<HTMLInputElement>(list, '[data-filter]')) {
    if ((c.type === 'checkbox' || c.type === 'radio') && !c.checked) continue;
    if (c.value) (wanted[c.dataset.filter!] ??= []).push(c.value);
  }
  const range = list.querySelector<HTMLInputElement>('[data-max]');
  const limit = range && range.value !== '' && range.value !== range.max ? Number(range.value) : Infinity;
  const word = list.querySelector<HTMLInputElement>('[data-word]')?.value.trim().toLocaleLowerCase() ?? '';
  const box = list.querySelector('[data-items]')!;
  const items = all(box, ':scope > [data-item]');
  const sort = list.querySelector<HTMLSelectElement>('[data-sort]')?.value ?? 'order';
  const price = (e: HTMLElement) => Number(e.dataset.price) || Infinity;
  const nights = (e: HTMLElement) => Number(e.dataset.n);
  const by: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    short: (a, b) => nights(a) - nights(b), long: (a, b) => nights(b) - nights(a),
    low: (a, b) => price(a) - price(b), high: (a, b) => (Number(b.dataset.price) || 0) - (Number(a.dataset.price) || 0),
  };
  const first = (a: HTMLElement, b: HTMLElement) => Number(a.dataset.item) - Number(b.dataset.item);
  const sorted = [...items].sort((a, b) => by[sort]?.(a, b) || first(a, b));
  if (sorted.some((e, i) => e !== items[i])) box.append(...sorted);

  const found = sorted.filter((e) => Object.entries(wanted).every(([k, v]) => v.some((x) => (e.dataset[k] ?? '').split(' ').includes(x)))
    && (limit === Infinity || price(e) <= limit) && (!word || (e.dataset.words ?? e.textContent ?? '').toLocaleLowerCase().includes(word)));
  const size = Number(list.dataset.size) || Infinity;
  const pager = list.querySelector<HTMLElement>('[data-pager]');
  const last = Math.max(1, Math.ceil(found.length / size));
  const at = Math.min(Number(list.dataset.page) || 1, last);
  const open = Boolean(list.dataset.all);
  const from = pager ? (at - 1) * size : 0;
  const show = new Set(open ? found : found.slice(from, from + size));
  for (const e of items) e.hidden = !show.has(e);
  for (const c of all(list, '[data-count]')) c.textContent = String(found.length);
  for (const c of all(list, '[data-none]')) c.hidden = found.length > 0;
  for (const c of all(list, '[data-more]')) c.hidden = open || found.length <= size;
  if (pager) {
    pager.hidden = last < 2;
    all<HTMLButtonElement>(pager, 'button').forEach((b, i) => {
      b.hidden = i >= last;
      if (i + 1 === at) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  const label = list.querySelector<HTMLElement>('[data-max-label]');
  if (label && range) label.textContent = `₹${Number(range.value).toLocaleString('en-IN')}`;
}
const refresh = (list: HTMLElement) => { list.dataset.page = '1'; apply(list); };

function clear(list: HTMLElement) {
  for (const c of all<HTMLInputElement>(list, '[data-filter], [data-max], [data-word]')) {
    if (c.type === 'checkbox') c.checked = false;
    else if (c.type === 'radio') c.checked = c.value === '';
    else c.value = c.type === 'range' ? c.max : '';
  }
  refresh(list);
}

function compare(list: HTMLElement) {
  const boxes = all<HTMLInputElement>(list, '[data-compare]');
  const on = boxes.filter((b) => b.checked);
  for (const b of boxes) b.disabled = on.length >= 3 && !b.checked;
  const bar = list.querySelector<HTMLElement>('[data-compare-bar]');
  if (!bar) return;
  bar.hidden = !on.length;
  all(bar, '[data-slot]').forEach((s, i) => { s.textContent = on[i]?.closest<HTMLElement>('[data-item]')!.querySelector('[data-name]')!.textContent ?? s.dataset.slot!; });
  const table = list.querySelector('[data-compare-table]')!;
  table.replaceChildren(...on.map((b) => {
    const card = b.closest('[data-item]')!;
    const column = document.createElement('li');
    column.className = 'rounded-xl bg-mist p-5';
    const title = document.createElement('strong');
    title.className = 'block text-lg leading-snug text-navy';
    title.textContent = card.querySelector('[data-name]')!.textContent;
    const facts = card.querySelector('[data-facts]')!.cloneNode(true) as HTMLElement;
    facts.hidden = false;
    column.append(title, facts);
    return column;
  }));
}

/** Everything chosen in a request panel that the enquiry form has no field for, as one readable line. */
function note(form: HTMLFormElement) {
  const found = new Map<string, string[]>();
  for (const c of all<Control>(form, '[data-note]')) {
    if (c.closest('[data-way][hidden]') || !c.value) continue;
    if (c instanceof HTMLInputElement && ['checkbox', 'radio'].includes(c.type) && !c.checked) continue;
    if (c.type === 'number' && c.value === '0') continue;
    const text = c instanceof HTMLSelectElement ? c.selectedOptions[0].text : c.dataset.text ?? c.value;
    found.set(c.dataset.note!, [...(found.get(c.dataset.note!) ?? []), text]);
  }
  return [...found].map(([k, v]) => `${k}: ${v.join(', ')}`).join('. ');
}

export function startDesk(root: HTMLElement, go: (url: string) => void) {
  const stop = new AbortController();
  const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K], at: HTMLElement) => void) =>
    root.addEventListener(type, (e) => { if (e.target instanceof HTMLElement || e.target instanceof SVGElement) fn(e, e.target as HTMLElement); }, { signal: stop.signal });

  const tab = (id: string, scroll = false) => {
    const pane = root.querySelector<HTMLElement>(`[data-desk-pane="${CSS.escape(id)}"]`);
    if (!pane) return;
    for (const b of all(root, '[data-desk-tab]')) b.setAttribute('aria-pressed', String(b.dataset.deskTab === id));
    for (const p of all(root, '[data-desk-pane]')) p.hidden = p !== pane;
    if (scroll) root.querySelector('[data-desk]')!.scrollIntoView();
  };
  const fromHash = () => {
    if (location.hash.startsWith('#desk-')) tab(location.hash.slice(6), true);
    else if (location.hash.startsWith('#package-')) { const box = document.getElementById(location.hash.slice(1)); if (box instanceof HTMLDialogElement && !box.open) box.showModal(); }
  };
  const way = (form: HTMLElement) => {
    const v = form.querySelector<HTMLInputElement>('[name=way]:checked')?.value;
    for (const p of all(form, '[data-way]')) p.hidden = p.dataset.way !== v;
  };
  const step = (box: HTMLElement, n: number) => {
    all(box, '[data-step]').forEach((s) => { s.hidden = Number(s.dataset.step) !== n; });
    all(box, '[data-dot]').forEach((s) => { s.dataset.on = String(Number(s.dataset.dot) <= n); });
    box.querySelector<HTMLElement>(`[data-step="${n}"] :is(input, select)`)?.focus();
  };
  const fill = (selector: string, value: string) => {
    const f = root.querySelector<Control>(selector);
    if (!f) return;
    f.value = value;
    f.closest('form')!.scrollIntoView({ block: 'center' });
    f.focus({ preventScroll: true });
  };

  on('click', (_e, at) => {
    if (at instanceof HTMLDialogElement) return at.close(); // The dark area around an open panel
    const b = at.closest<HTMLElement>('button, a, [data-close]');
    if (!b) return;
    const d = b.dataset;
    const list = b.closest<HTMLElement>('[data-list]');
    if (d.deskTab) tab(d.deskTab);
    else if (d.go) tab(d.go, true);
    else if (d.open) (document.getElementById(d.open) as HTMLDialogElement | null)?.showModal();
    else if ('close' in d) b.closest('dialog')!.close();
    else if (d.fill) fill(d.fill, d.value ?? '');
    else if (d.route) { const f = b.closest('form')!; [(f.elements.namedItem('from') as Control).value, (f.elements.namedItem('to') as Control).value] = d.route.split('|'); }
    else if ('swap' in d) { const f = b.closest('form')!, x = f.elements.namedItem('from') as Control, y = f.elements.namedItem('to') as Control; [x.value, y.value] = [y.value, x.value]; }
    else if (d.count) { const x = b.parentElement!.querySelector('input')!; x.value = String(Math.min(Number(x.max), Math.max(Number(x.min), Number(x.value) + Number(d.count)))); }
    else if (d.toStep) step(b.closest<HTMLElement>('[data-planner]')!, Number(d.toStep));
    else if (list && 'showAll' in d) { list.dataset.all = '1'; apply(list); }
    else if (list && 'clear' in d) clear(list);
    else if (list && d.page) { list.dataset.page = d.page; apply(list); list.querySelector('[data-items]')!.scrollIntoView(); }
    else if (list && d.limit) { const r = list.querySelector<HTMLInputElement>('[data-max]')!; r.value = d.limit; refresh(list); }
    else if (list && d.view) { list.dataset.look = d.view; for (const v of all(list, '[data-view]')) v.setAttribute('aria-pressed', String(v === b)); }
    else if (list && 'toggleFilters' in d) { const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open)); list.querySelector('[data-filters]')!.classList.toggle('max-lg:hidden', !open); }
    else if (list && 'compareClear' in d) { for (const c of all<HTMLInputElement>(list, '[data-compare]')) c.checked = false; compare(list); }
    else if (list && 'save' in d) {
      const card = b.closest<HTMLElement>('[data-item]')!, mine = saved();
      const was = mine.delete(card.dataset.slug!);
      if (!was) mine.add(card.dataset.slug!);
      store('localStorage', SAVED, [...mine].join(' '));
      b.setAttribute('aria-pressed', String(!was));
      card.dataset.saved = was ? '' : 'yes';
      apply(list);
    }
  });
  on('input', (_e, at) => {
    const list = at.closest<HTMLElement>('[data-list]');
    if (at.matches('[name=way]')) way(at.closest('form')!);
    if (list && at.matches('[data-filter], [data-max], [data-word], [data-sort]')) refresh(list);
    if (list && at.matches('[data-compare]')) compare(list);
  });
  on('submit', (e, at) => {
    const form = at as HTMLFormElement;
    const v = (n: string) => (form.elements.namedItem(n) as Control | null)?.value?.trim() ?? '';
    if (form.matches('[data-search]')) {
      e.preventDefault();
      const chosen = { kinds: v('kinds'), length: v('length'), max: v('max') };
      if (v('place')) {
        store('sessionStorage', FIND, JSON.stringify(chosen));
        root.querySelector<HTMLElement>(`[data-desk-pane]:not([hidden]) [data-place="${CSS.escape(v('place'))}"] a[data-packages]`)?.click();
        return;
      }
      const list = form.closest<HTMLElement>('[data-list]')!;
      choose(list, chosen);
      list.dataset.all = '1';
      refresh(list);
      list.querySelector('[data-results]')!.scrollIntoView();
    } else if (form.matches('[data-ask]')) {
      const submitter = (e as SubmitEvent).submitter;
      e.preventDefault();
      if (submitter?.dataset.find) { // The honeymoon panel searches its own list
        const list = form.closest<HTMLElement>('[data-list]')!;
        choose(list, { region: v('region'), length: v('length') });
        refresh(list);
        list.querySelector('[data-results]')!.scrollIntoView();
        return;
      }
      const query = new URLSearchParams({ category: v('category') });
      for (const n of ['from', 'to', 'depart', 'return']) if (v(n) && !(form.elements.namedItem(n) as HTMLElement).closest('[data-way][hidden]')) query.set(n, v(n));
      const people = v('travellers') || String(['adults', 'kids', 'infants'].reduce((n, k) => n + Number(v(k)), 0) || '');
      if (people) query.set('travellers', people);
      const text = note(form);
      if (text) query.set('message', text);
      go(`${form.getAttribute('action')}?${query}`);
    }
  });
  function choose(list: HTMLElement, chosen: Record<string, string>) {
    for (const [k, x] of Object.entries(chosen)) {
      if (k === 'max') { const r = list.querySelector<HTMLInputElement>('[data-max]'); if (r) r.value = x || r.max || ''; continue; }
      if (k === 'length' && !list.querySelector('[data-filter=length]')) { // This list has a box for each number of nights
        for (const c of all<HTMLInputElement>(list, '[data-filter=n]')) c.checked = x === (+c.value <= 3 ? 'short' : +c.value <= 5 ? 'mid' : 'long');
        continue;
      }
      for (const c of all<HTMLInputElement>(list, `[data-filter="${k}"]`)) if (c.type === 'hidden') c.value = x; else c.checked = c.value === x;
    }
  }

  // First state
  const mine = saved();
  for (const list of all(root, '[data-list]')) {
    for (const card of all(list, '[data-slug]')) if (mine.has(card.dataset.slug!)) { card.dataset.saved = 'yes'; card.querySelector('[data-save]')?.setAttribute('aria-pressed', 'true'); }
    if (list.dataset.list === 'place') {
      const asked = store('sessionStorage', FIND);
      if (asked) {
        store('sessionStorage', FIND, null);
        choose(list, JSON.parse(asked));
        apply(list);
        if (!list.querySelector('[data-item]:not([hidden])')) clear(list); // Better to show every plan than none
        continue;
      }
    }
    apply(list);
  }
  for (const f of all(root, '[data-flight]')) way(f);
  fromHash();
  addEventListener('hashchange', fromHash, { signal: stop.signal });
  return () => stop.abort();
}
