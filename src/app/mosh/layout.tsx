import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './_docs/docs.css';
import { DocsShell } from './_docs/DocsShell';
export const metadata: Metadata = {
  title: { default: 'Mosh UI', template: '%s · Mosh UI' },
  description: 'The pop-punk component kit Phottly is built with.',
};
export default function MoshDocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
