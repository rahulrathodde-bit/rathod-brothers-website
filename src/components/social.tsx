import type { ReactNode } from 'react';
import { WhatsAppIcon } from './icons';

const svg = (d: ReactNode) => <svg viewBox="0 0 24 24" className="h-[62%] w-[62%]" fill="currentColor" aria-hidden="true">{d}</svg>;
const look: Record<string, [label: string, colour: string, mark: ReactNode]> = {
  facebook: ['Facebook', 'bg-[#1666d6]', svg(<path d="M13.700 21v-8h2.700l.5-3.300h-3.200V7.600c0-1 .4-1.700 1.800-1.700H17V3.100C16.600 3 15.700 3 14.700 3c-2.500 0-4.200 1.500-4.200 4.300v2.400H7.700V13h2.800v8h3.200Z" />)],
  instagram: ['Instagram', 'bg-[linear-gradient(45deg,#e8782a,#cf2f68_50%,#7b3fc0)]', svg(<path fillRule="evenodd" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 2.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm4.700-3.400a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200Z" />)],
  linkedin: ['LinkedIn', 'bg-[#0a62b5]', svg(<path d="M4.500 9h3.400v11H4.500V9Zm1.700-5.400a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h3.200v1.500c.5-.9 1.700-1.800 3.400-1.800 3.500 0 4.200 2.200 4.200 5.200V20h-3.400v-5.400c0-1.300 0-2.900-1.800-2.900s-2.100 1.400-2.100 2.800V20H10V9Z" />)],
  youtube: ['YouTube', 'bg-[#d5190f]', svg(<path fillRule="evenodd" d="M4.500 5.500C6.500 5 17.500 5 19.500 5.500 21.500 6 22 8 22 12s-.5 6-2.500 6.500c-2 .5-13 .5-15 0C2.500 18 2 16 2 12s.500-6 2.500-6.500ZM10 8.800v6.400l5.500-3.200L10 8.800Z" />)],
};

/** WhatsApp and the group's social pages. A page without an address in src/content/settings.ts gets no icon. */
export function SocialIcons({ whatsapp, whatsappLabel, links }: { whatsapp: string; whatsappLabel: string; links: Record<string, string> }) {
  const box = 'grid h-10 w-10 place-items-center rounded-xl text-white shadow-[0_2px_6px_rgb(11_31_59/0.25)] transition-transform hover:-translate-y-0.5';
  return (
    <ul className="flex gap-2">
      <li><a href={whatsapp} aria-label={whatsappLabel} className={`${box} bg-[#1b7f4b]`}><WhatsAppIcon className="h-7 w-7" /></a></li>
      {Object.keys(look).filter((k) => links[k]?.startsWith('https://')).map((k) => (
        <li key={k}><a href={links[k]} rel="noopener" target="_blank" aria-label={look[k][0]} className={`${box} ${look[k][1]}`}>{look[k][2]}</a></li>
      ))}
    </ul>
  );
}
