import '@/app/fonts';
import '@/app/globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = { title: 'Dashboard | Rathod Brothers', robots: { index: false, follow: false }, icons: { icon: '/icon.png' } };
export const dynamic = 'force-dynamic';
export default function AdminRoot({ children }: { children: ReactNode }) {
  return <html lang="en-IN"><body className="bg-mist text-base">{children}</body></html>;
}
