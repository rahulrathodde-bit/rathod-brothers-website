'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronIcon, CloseIcon, PlayIcon } from './icons';

export type Shot = { id: string; src: string; alt: string; caption: string; width: number; height: number; group: string };

export function GalleryView({ shots, groups, labels }: { shots: Shot[]; groups: { value: string; label: string }[]; labels: { all: string; close: string; previous: string; next: string } }) {
  const [group, setGroup] = useState('');
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const list = shots.filter((s) => !group || s.group === group);
  const move = (d: number) => setAt((i) => (i + d + list.length) % list.length);
  const now = list[at];
  const arrow = 'grid h-12 w-12 place-items-center bg-white/10 text-white hover:bg-white/25';
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2">
        {[{ value: '', label: labels.all }, ...groups].map((g) => (
          <button key={g.value} type="button" data-value={g.value} aria-pressed={group === g.value} onClick={() => { setGroup(g.value); setAt(0); }} className={`min-h-12 rounded-full border px-5 font-medium ${group === g.value ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy'}`}>{g.label}</button>
        ))}
      </div>
      <ul data-shots className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {list.map((s, i) => (
          <li key={s.id} data-group={s.group} className="mb-5 break-inside-avoid">
            <button type="button" className="zoom block w-full text-left" onClick={() => { setAt(i); box.current?.showModal(); }}>
              <span className="frame block"><Image src={s.src} alt={s.alt} width={s.width} height={s.height} quality={70} sizes="(min-width:1024px) 26rem, (min-width:640px) 50vw, 100vw" className="h-auto w-full" /></span>
              <span className="mt-2 block font-medium text-navy">{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={box} aria-label={now?.caption} className="m-auto h-dvh w-screen bg-transparent p-4 text-white md:p-8" onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }} onClick={(e) => e.target === box.current && box.current?.close()}>
        {now && (
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-center justify-between gap-4"><p className="font-bold text-xl">{now.caption}</p><button type="button" className={arrow} aria-label={labels.close} onClick={() => box.current?.close()}><CloseIcon /></button></div>
            <div className="relative min-h-0 flex-1"><Image key={now.id} src={now.src} alt={now.alt} fill quality={75} sizes="100vw" className="object-contain" /></div>
            <div className="flex justify-center gap-3"><button type="button" className={arrow} aria-label={labels.previous} onClick={() => move(-1)}><ChevronIcon className="h-6 w-6 rotate-90" /></button><button type="button" className={arrow} aria-label={labels.next} onClick={() => move(1)}><ChevronIcon className="h-6 w-6 -rotate-90" /></button></div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function Video({ id, title, poster, label }: { id: string; title: string; poster?: string; label: string }) {
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video bg-navy">
        {on ? <iframe className="h-full w-full" title={title} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
          : <button type="button" onClick={() => setOn(true)} aria-label={`${label}: ${title}`} className="absolute inset-0 grid place-items-center">
              {poster && <Image src={poster} alt="" fill sizes="(min-width:768px) 40rem, 100vw" className="object-cover" />}
              <span className="relative grid h-20 w-20 place-items-center bg-gold text-navy-deep"><PlayIcon className="h-9 w-9" /></span>
            </button>}
      </div>
      <figcaption className="mt-2 font-medium text-navy">{title}</figcaption>
    </figure>
  );
}
