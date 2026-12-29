/** The Rathod Brothers badge with the name beside it. To change the badge, replace the logo and icon files in /public. */
export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-192.webp" alt="" width={192} height={192} className="h-14 w-14 shrink-0 sm:h-[4.5rem] sm:w-[4.5rem]" />
      <span className={`min-[360px]:whitespace-nowrap font-display text-[1.45rem] leading-7 sm:text-[1.75rem] ${light ? 'text-white' : 'text-navy'}`}>{name}</span>
    </span>
  );
}
