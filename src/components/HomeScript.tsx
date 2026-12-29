'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { startHome } from '@/lib/home';

/** Wraps the server-rendered home page sections and gives them their behaviour. */
export function HomeScript({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => startHome(ref.current!), []);
  return <div ref={ref} data-home>{children}</div>;
}
