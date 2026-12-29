import type { Ground } from '@/components/mosh/lib/tokens';
export const CATEGORIES = [
  'Actions',
  'Forms',
  'Overlays',
  'Feedback',
  'Navigation',
  'Display',
  'Brand & motion',
] as const;
export type Category = (typeof CATEGORIES)[number];
export type PropDoc = {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
};
export type ApiDoc = {
  name: string;
  description?: string;
  props: PropDoc[];
  extends?: string;
};
export type ExampleDoc = {
  name: string;
  title: string;
  description?: string;
  ground?: Ground;
  layout?: 'center' | 'start' | 'stretch';
  minHeight?: number;
};
export type ComponentDoc = {
  slug: string;
  name: string;
  category: Category;
  description: string;
  file: string;
  exports: string[];
  primitive?: string;
  client?: boolean;
  status?: 'new' | 'beta';
  playground?: string;
  examples: ExampleDoc[];
  api?: ApiDoc[];
  keyboard?: {
    keys: string[];
    action: string;
  }[];
  notes?: {
    title: string;
    items: string[];
  }[];
};
export type FoundationDoc = {
  slug: string;
  name: string;
  description: string;
};
export type PatternDoc = {
  slug: string;
  name: string;
  description: string;
  components: string[];
  ground?: Ground;
  minHeight?: number;
};
