type P = { className?: string };
const s = (d: string) => function Icon({ className = 'h-5 w-5' }: P) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
};
export const SearchIcon = s('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5');
export const MenuIcon = s('M3 7h18M3 12h18M3 17h18');
export const CloseIcon = s('M5 5l14 14M19 5 5 19');
export const ChevronIcon = s('M6 9l6 6 6-6');
export const CheckIcon = s('M5 12.5l4.5 4.5L19 7.5');
export const GlobeIcon = s('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c5 5.5 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18');
export const ArrowIcon = s('M4 12h16M14 6l6 6-6 6');
export const PinIcon = s('M12 21s7-6.500 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12Zm0-9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z');
export const SwapIcon = s('M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7');
export const PlaneIcon = s('M10.500 13.500 3 11l1.500-1.500 7 .5L16 5.500c1-1 2.500-1.500 3-1s0 2-1 3L13.500 12l.5 7-1.500 1.500-2-7Zm0 0-4 4M4.500 17l2.500 2.500');
export const PalmIcon = s('M13 21c1-5 .5-8.500-1-12M12 9C10 5.500 7 5 4.500 7M12 9c-3.500-.5-6 1-7 4M12 9c1-3.500 4-4.500 7-3M12 9c3.500-.5 6 1.500 6.500 4.500M7 21h11');
export const HotelIcon = s('M4 21V4h10v17M14 9h6v12M2 21h20M7.500 8h3M7.500 12h3M7.500 16h3M17 13h.01M17 17h.01');
export const CarIcon = s('M4 16v-4l2-6h12l2 6v4M3 12h18v6H3v-6ZM5 18v2M19 18v2M7 15h.01M17 15h.01');
export const ClockIcon = s('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3.500 2');
export const TeamIcon = s('M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6.500 9a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14a6.500 6.500 0 0 1 3.500 6');
export const ListIcon = s('M4 6l1.500 1.500L8 5M4 13l1.500 1.500L8 12M4 19.500 5.500 21 8 18.500M12 6.500h8M12 13.500h8M12 20h8');
export const PlayIcon = s('M8 5v14l11-7z');
export const PersonIcon = s('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7.500 8.500a7.500 7.500 0 0 1 15 0');
export function WhatsAppIcon({ className = 'h-5 w-5' }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2a9.900 9.900 0 0 0-8.500 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18.100a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-3-.2-.3A8.100 8.100 0 1 1 12 20.100Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300A2.900 2.900 0 0 0 6.800 10a5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.700 2.300.700 3.100.600.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.200-1.200-.1-.1-.3-.2-.500-.3Z" />
    </svg>
  );
}
export const BriefcaseIcon = s('M4 8h16v11H4V8Zm5 0V5h6v3M4 13h16M12 12v2');
export const VisaIcon = s('M6 3h9l4 4v14H6V3Zm9 0v4h4M9 12h6M9 16h4');
export const PassportIcon = s('M5 3h14v18H5V3Zm7 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM8.500 10.500h7M9 17.500h6');
export const BusIcon = s('M5 4h14v13H5V4Zm0 7h14M8 17v2.500M16 17v2.500M8 14h.01M16 14h.01M12 4v7');
export const TrainIcon = s('M7 3h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2Zm-2 8h14M9 14h.01M15 14h.01M9 17l-3 4M15 17l3 4M12 3v8');
export const ShieldIcon = s('M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6L12 3Zm-3 9 2.200 2.200L15.500 10');
export const PhoneIcon = s('M6.500 3.500 9.500 4l1.500 4-2 1.500a12 12 0 0 0 5.500 5.500l1.500-2 4 1.500.5 3a2 2 0 0 1-2 2.500C10.500 20 4 13.500 4 5.500a2 2 0 0 1 2.500-2Z');
export const FormIcon = s('M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4');
export const MountainIcon = s('M2 20 9 7l4 7 2-3 7 9H2ZM7 11l2 1.500L11 11M17 5h.01');
export const GemIcon = s('M7 4h10l4 6-9 11L3 10l4-6ZM3 10h18M9 10l3 11 3-11M7 4l2 6 3-6 3 6 2-6');
export const TempleIcon = s('M4 21V11h16v10M2 21h20M5 11l7-7 7 7M12 4V2M8 21v-6M12 21v-6M16 21v-6');
export const PawIcon = s('M12 12c-3 0-5.500 3-5.500 5.500S9 20 12 20s5.500.500 5.500-2.500S15 12 12 12ZM5 11.500a1.500 2 0 1 0 0-.01M9 7a1.500 2.200 0 1 0 0-.01M15 7a1.500 2.200 0 1 0 0-.01M19 11.500a1.500 2 0 1 0 0-.01');
export const HeartIcon = s('M12 20.500C5 15.500 3 12 3 8.800A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 9 1.800c0 3.200-2 6.700-9 11.700Z');
export const CalendarIcon = s('M4 6h16v14H4V6Zm0 5h16M8 3v5M16 3v5');
export const CupIcon = s('M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9Zm12 1h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3');
export const PlateIcon = s('M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm0-4a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 5v5M22 5v14');
export const BedIcon = s('M3 19v-13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6M6.500 12a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Z');
export const CameraIcon = s('M3 8h4l2-3h6l2 3h4v11H3V8Zm9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z');
export const BoatIcon = s('M3 15h18l-2.500 5h-13L3 15ZM11 12V3l7 9h-7ZM8 12V7');
export const TagIcon = s('M3 12V4h8l10 10-8 8L3 12ZM7.500 8.500h.01');
export const StampIcon = s('M9 13c0-3-1.500-4-1.500-6.500a4.500 4.500 0 0 1 9 0C16.500 9 15 10 15 13M5 17v-2.500h14V17H5ZM5 20.500h14');
export const FilterIcon = s('M3 5h18l-7 8v6l-4 2v-8L3 5Z');
export const GridIcon = s('M4 4h7v7H4V4ZM13 4h7v7h-7V4ZM4 13h7v7H4v-7ZM13 13h7v7h-7v-7Z');
export const BookmarkIcon = s('M6 3h12v18l-6-4.500L6 21V3Z');
export const LeafIcon = s('M20 4C10 4 5 9 5 15c0 2 1 4 1 4s2 1 4 1c6 0 10-6 10-16ZM4 21c2-6 6-9 10-11');
export const StarIcon = s('M12 15.500a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13ZM8 14.500 6.500 22l5.500-2.500 5.500 2.500L16 14.500M12 6l1 2 2.200.300-1.600 1.500.4 2.200-2-1-2 1 .4-2.200L8.800 8.300 11 8l1-2Z');
export const MailIcon = s('M3 5.500h18v13H3v-13Zm0 1 9 7 9-7');

/** Filled icons for the services on the home page. */
const f = (d: string) => function Icon({ className = 'h-5 w-5' }: P) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={d} /></svg>;
};
export const SolidPlane = f('M21.600 2.400c-1-1-2.900-.6-4.100.6l-3.700 3.700L4.200 4.200 2.600 5.800l7.600 4.500-3.800 3.800-2.800-.4L2.200 15.100l3.900 1.900.8.9 1.900 3.900 1.400-1.400-.4-2.800 3.800-3.800 4.500 7.600 1.600-1.600-2.500-9.600 3.700-3.700c1.300-1.200 1.700-3.100.7-4.100Z');
export const SolidBed = f('M2 5h2v8h18v7h-2v-3H4v3H2V5Zm4.500 2.500a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600ZM10 7h8a4 4 0 0 1 4 4v1H10V7Z');
export const SolidBus = f('M4 4h16a2 2 0 0 1 2 2v11h-2.200a2.400 2.400 0 0 1-4.600 0H8.800a2.400 2.400 0 0 1-4.600 0H2V6a2 2 0 0 1 2-2Zm0 2.500V11h4.300V6.500H4Zm5.900 0V11h4.200V6.500H9.900Zm5.800 0V11H20V6.500h-4.300ZM6.500 15.300a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200Zm11 0a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200Z');
export const SolidPassport = f('M5.500 2h13A1.500 1.500 0 0 1 20 3.500v17a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 20.500v-17A1.500 1.500 0 0 1 5.500 2ZM12 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-3.500 4.300A3.700 3.700 0 0 1 10.300 7c-.3.7-.5 1.500-.6 2.300H8.500Zm0 1.400h1.200c.1.800.3 1.600.6 2.300a3.700 3.700 0 0 1-1.800-2.300Zm2.500-1.400c.2-1.500.7-2.700 1-2.700s.8 1.200 1 2.700h-2Zm0 1.400h2c-.2 1.500-.7 2.700-1 2.700s-.8-1.200-1-2.700Zm3.300-1.400c-.1-.8-.3-1.600-.6-2.300a3.700 3.700 0 0 1 1.800 2.300h-1.200Zm0 1.400h1.200a3.700 3.700 0 0 1-1.800 2.300c.3-.7.5-1.500.6-2.300ZM8 17.500V19h8v-1.500H8Z');
export const SolidPalm = f('M11.500 8.200C10.800 5.300 8.400 3.600 5.600 4.200c1.400.4 2.300 1 2.900 1.900C5.300 5.700 2.700 7.600 2.300 11c1.600-1.500 3.200-2.100 5-2-1.600 1.300-2.200 3.100-1.700 5.400 1.200-2.200 2.900-3.600 5-4.300.9 2.900.9 5.700.1 8.400C7.200 18.600 4 19.600 2 22h20c-1.900-2.300-4.900-3.300-8.300-3.500.8-2.900.6-5.800-.5-8.500 2.200.4 4 1.500 5.400 3.500.2-2.300-.6-4-2.300-5.100 1.900-.3 3.600.1 5.300 1.400C20.900 6.600 18 5 14.900 5.700c.5-1 1.300-1.700 2.700-2.300-2.900-.2-5.200 1.600-6.100 4.800Z');
export const SolidCase = f('M9 3h6a2 2 0 0 1 2 2v2h3.500A1.500 1.500 0 0 1 22 8.500V13h-8.500v-1h-3v1H2V8.500A1.500 1.500 0 0 1 3.500 7H7V5a2 2 0 0 1 2-2Zm0 4h6V5H9v2ZM2 14.500h8.500v1.500h3v-1.500H22v5a1.500 1.500 0 0 1-1.500 1.500h-17A1.500 1.500 0 0 1 2 19.500v-5Z');
export const SolidCar = f('M7.200 5h9.600a2 2 0 0 1 1.900 1.300L20.200 10A2.500 2.500 0 0 1 22 12.400V19a1 1 0 0 1-1 1h-1.500a1 1 0 0 1-1-1v-1.500h-13V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6.600A2.500 2.500 0 0 1 3.800 10l1.500-3.700A2 2 0 0 1 7.200 5Zm.2 2L6.200 10h11.600l-1.200-3H7.400ZM6 12.300a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800Zm12 0a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800Z');
