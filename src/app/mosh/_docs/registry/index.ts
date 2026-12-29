import { BRAND_DOCS } from './brand';
import { CORE_DOCS } from './core';
import { DISPLAY_DOCS } from './display';
import { FORMS_DOCS } from './forms';
import { FOUNDATION_DOCS } from './foundations';
import { NAVIGATION_DOCS } from './navigation';
import { OVERLAYS_DOCS } from './overlays';
import { PATTERN_DOCS } from './patterns';
import { CATEGORIES, type Category, type ComponentDoc } from './types';
export { CATEGORIES, FOUNDATION_DOCS, PATTERN_DOCS };
export type * from './types';
export const COMPONENT_DOCS: ComponentDoc[] = [
  ...CORE_DOCS,
  ...FORMS_DOCS,
  ...OVERLAYS_DOCS,
  ...DISPLAY_DOCS,
  ...NAVIGATION_DOCS,
  ...BRAND_DOCS,
].sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.name.localeCompare(b.name));
export function getComponentDoc(slug: string) {
  return COMPONENT_DOCS.find((doc) => doc.slug === slug) ?? null;
}
export function getPatternDoc(slug: string) {
  return PATTERN_DOCS.find((doc) => doc.slug === slug) ?? null;
}
export type NavItem = {
  title: string;
  href: string;
  status?: 'new' | 'beta';
};
export type NavGroup = {
  title: string;
  items: NavItem[];
};
export function getDocsNav(): NavGroup[] {
  const byCategory = new Map<Category, NavItem[]>();
  for (const doc of COMPONENT_DOCS) {
    const items = byCategory.get(doc.category) ?? [];
    items.push({ title: doc.name, href: `/mosh/components/${doc.slug}`, status: doc.status });
    byCategory.set(doc.category, items);
  }
  return [
    {
      title: 'Get started',
      items: [{ title: 'Introduction', href: '/mosh' }],
    },
    {
      title: 'Foundations',
      items: FOUNDATION_DOCS.map((doc) => ({ title: doc.name, href: `/mosh/foundations/${doc.slug}` })),
    },
    ...(PATTERN_DOCS.length
      ? [
          {
            title: 'Patterns',
            items: PATTERN_DOCS.map((doc) => ({ title: doc.name, href: `/mosh/patterns/${doc.slug}` })),
          },
        ]
      : []),
    ...CATEGORIES.filter((category) => byCategory.has(category)).map((category) => ({
      title: category,
      items: byCategory.get(category) ?? [],
    })),
  ];
}
export function getReadingOrder(): NavItem[] {
  return getDocsNav().flatMap((group) => group.items);
}
