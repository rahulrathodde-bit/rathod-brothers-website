'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { startMotion } from '@/lib/motion';

/** Starts the entrance animations again on every page. */
export function Motion() {
  const path = usePathname();
  useEffect(() => startMotion(document), [path]);
  return null;
}
