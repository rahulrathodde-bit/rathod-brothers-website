'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { startDesk } from '@/lib/desk';

/** Wraps server-rendered travel content and gives it its behaviour. */
export function DeskScript({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => startDesk(ref.current!, (url) => router.push(url)), [router]);
  return <div ref={ref} data-travel className={className}>{children}</div>;
}
