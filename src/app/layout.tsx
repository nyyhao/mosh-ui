import type { ReactNode } from 'react';
import { IconProvider } from '@/components/mosh/lib/icon-provider';
import './globals.css';
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-ground="ink">
      <body className="mosh-ground min-h-dvh bg-mosh-ink font-mosh-body antialiased">
        <IconProvider>{children}</IconProvider>
      </body>
    </html>
  );
}
