import type { ComponentType } from 'react';
import { BRAND_EXAMPLES } from './loaders.brand';
import { CORE_EXAMPLES } from './loaders.core';
import { DISPLAY_EXAMPLES } from './loaders.display';
import { FORMS_EXAMPLES } from './loaders.forms';
import { NAVIGATION_EXAMPLES } from './loaders.navigation';
import { OVERLAYS_EXAMPLES } from './loaders.overlays';
type ExampleModule = Record<string, unknown>;
const LOADERS: Record<string, () => Promise<ExampleModule>> = {
  ...CORE_EXAMPLES,
  ...FORMS_EXAMPLES,
  ...OVERLAYS_EXAMPLES,
  ...DISPLAY_EXAMPLES,
  ...NAVIGATION_EXAMPLES,
  ...BRAND_EXAMPLES,
};
export async function loadExamples(slug: string): Promise<Record<string, ComponentType>> {
  const load = LOADERS[slug];
  if (!load) return {};
  return (await load()) as Record<string, ComponentType>;
}
