'use client';

import { useState } from 'react';

export function OfficeCard({ name, address, query, link, labels }: { name: string; address: string; query: string; link?: string; labels: { directions: string; showMap: string; mapNote: string } }) {
  const [map, setMap] = useState(false);
  const q = encodeURIComponent(query);
  return (
    <article className="card flex flex-col overflow-hidden">
      <div className={`grid place-items-center bg-[#dfe5ec] ${map ? 'h-80' : 'h-44'}`}>
        {map ? (
          <iframe title={`${name}: Google Maps`} src={`https://www.google.com/maps?q=${q}&output=embed`} className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <div className="text-center"><button type="button" className="btn-line text-navy" onClick={() => setMap(true)}>{labels.showMap}</button><p className="mt-3 text-[0.95rem]">{labels.mapNote}</p></div>
        )}
      </div>
      <div className="flex-1 p-7">
        <h3 className="text-2xl">{name}</h3>
        <address className="mt-3 not-italic">{address}</address>
        <a className="link mt-5 inline-block" href={link?.startsWith('https://') ? link : `https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener">{labels.directions}</a>
      </div>
    </article>
  );
}
