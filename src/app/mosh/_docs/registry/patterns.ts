import type { PatternDoc } from './types';
export const PATTERN_DOCS: PatternDoc[] = [
  {
    slug: 'poster',
    name: 'Poster editor',
    description:
      'Combine a live preview with an editable headline and a rotation control. Resize the canvas to see the controls stack.',
    components: ['input', 'slider', 'switch', 'button', 'ground'],
    ground: 'ink',
  },
  {
    slug: 'share',
    name: 'Share a collection',
    description:
      'Create a link, choose whether downloads are available, and copy the result without leaving the dialog.',
    components: ['dialog', 'button', 'switch', 'copy-button', 'card'],
    ground: 'paper',
    minHeight: 390,
  },
];
