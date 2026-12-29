'use client';

import { useRef, useState, type ReactNode } from 'react';
import { ChevronIcon } from './icons';

type RailProps = { title?: ReactNode; previous: string; next: string; light?: boolean; children: ReactNode };

/** A row of cards that scrolls sideways by touch, trackpad, keyboard or the two buttons. */
export function CityRail({ title, previous, next, light = false, children }: RailProps) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (way: 1 | -1) => {
    const el = rail.current!;
    const end = way === 1 ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 : el.scrollLeft <= 8;
    el.scrollTo({ left: end ? (way === 1 ? 0 : el.scrollWidth) : el.scrollLeft + way * el.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const button = `grid shrink-0 place-items-center rounded-full border ${light ? 'h-12 w-12 border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white' : 'h-9 w-9 border-white/60 hover:bg-white hover:text-navy'}`;
  return (
    <div data-rail>
      <div className="flex items-end justify-between gap-4">
        <div>{title}</div>
        <div className="flex gap-2">
          <button type="button" aria-label={previous} onClick={() => move(-1)} className={button}><ChevronIcon className="h-5 w-5 rotate-90" /></button>
          <button type="button" aria-label={next} onClick={() => move(1)} className={button}><ChevronIcon className="h-5 w-5 -rotate-90" /></button>
        </div>
      </div>
      <ul ref={rail} className={`flex snap-x overflow-x-auto [scrollbar-width:none] ${light ? '-ml-2 mr-[calc(50%-50vw)] mt-5 scroll-pl-2 gap-5 pb-8 pl-2 pr-8 pt-2' : 'mt-2.5 gap-2.5 p-1'}`}>{children}</ul>
    </div>
  );
}

/** Two or more rows of cards behind buttons, such as International and India. */
export function TabbedRails({ tabs, previous, next }: { tabs: { label: string; cards: ReactNode }[]; previous: string; next: string }) {
  const [at, setAt] = useState(0);
  const buttons = (
    <div className="flex flex-wrap gap-2" data-tabs>
      {tabs.map((x, i) => <button key={x.label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="min-h-11 rounded-full border border-line bg-white px-5 font-semibold text-navy hover:border-blue aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-white">{x.label}</button>)}
    </div>
  );
  return tabs.map((x, i) => <div key={x.label} data-pane hidden={i !== at}><CityRail light title={buttons} previous={previous} next={next}>{x.cards}</CityRail></div>);
}
