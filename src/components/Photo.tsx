import Image from 'next/image';
import type { Img } from '@/lib/content';

export function Photo({ image, sizes, className = '', priority = false }: { image: Img; sizes: string; className?: string; priority?: boolean }) {
  return <Image src={`/media/${image.id}`} alt={image.alt} width={image.width} height={image.height} sizes={sizes} preload={priority} quality={70} className={`h-full w-full object-cover ${className}`} />;
}
