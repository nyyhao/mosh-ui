import type { ComponentDoc } from './types';
export const CORE_DOCS: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    description:
      'The pill in the printed voice. Colors come from the ground, so the same primary button is pink on ink and black on pink. Big sizes lift and tilt on hover; every size shrinks when pressed.',
    file: 'button',
    exports: ['Button', 'buttonVariants'],
    primitive: '@radix-ui/react-slot',
    playground: 'ButtonPlayground',
    examples: [
      {
        name: 'ButtonVariants',
        title: 'Variants',
        description:
          'One primary per view. Secondary for the second choice, outline and ghost for everything else.',
      },
      {
        name: 'ButtonOnGrounds',
        title: 'On every ground',
        description: 'No props change between these rows. The ground does the work.',
        layout: 'stretch',
      },
      {
        name: 'ButtonSizes',
        title: 'Sizes',
        description:
          'md (44px) is the touch-safe default. lg and xl are for marketing calls to action and lift on hover.',
      },
      {
        name: 'ButtonWithIcons',
        title: 'Icons',
        description:
          'Icons take the label size and a 2.6 stroke. Mark a trailing arrow with data-icon="trailing" and it nudges on hover.',
      },
      {
        name: 'ButtonTag',
        title: 'Price tag',
        description: 'A trailing pill for the cost of the action. The studio Generate button.',
      },
      {
        name: 'ButtonLoading',
        title: 'Loading',
        description:
          'The label keeps its width under the spinner, so rows don’t jump. loadingText swaps the label instead.',
      },
      {
        name: 'ButtonAsLink',
        title: 'As a link',
        description: 'asChild hands the styling to a Next.js Link or an anchor.',
      },
    ],
    api: [
      {
        name: 'Button',
        extends: 'button',
        props: [
          {
            name: 'variant',
            type: "'primary' | 'secondary' | 'outline' | 'soft' | 'ghost' | 'danger' | 'link'",
            default: "'primary'",
            description: 'Role of the action. Colors resolve from the ground.',
          },
          {
            name: 'size',
            type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: 'Height 28, 36, 44, 56 or 64px.',
          },
          {
            name: 'motion',
            type: "'lift' | 'press' | 'none'",
            default: "'lift' from lg, else 'press'",
            description: 'Hover and press feel. lift raises and tilts; press only shrinks.',
          },
          { name: 'block', type: 'boolean', default: 'false', description: 'Full width of the container.' },
          {
            name: 'loading',
            type: 'boolean',
            default: 'false',
            description: 'Spinner over the label, aria-busy, clicks ignored. Keeps full color.',
          },
          {
            name: 'loadingText',
            type: 'ReactNode',
            description: 'Label shown next to the spinner while loading.',
          },
          {
            name: 'tag',
            type: 'ReactNode',
            description: 'Trailing pill, e.g. a price. Colors invert against the button.',
          },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto the single child element instead of rendering a button.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Enter'], action: 'Activates the button' },
      { keys: ['Space'], action: 'Activates the button' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Write labels as verbs with an object: “Generate 6 photos”, not “Submit”.',
          'One primary per surface. Two pink pills side by side read as no decision.',
          'Destructive actions use danger and say what goes: “Delete 12 photos”.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The focus ring is 3px in the ground’s focus color, 3px out, and never removed.',
          'Loading sets aria-busy and swallows activation without disabling, so focus stays on the button.',
          'Every size from md up meets the 44px touch target.',
        ],
      },
    ],
  },
  {
    slug: 'icon-button',
    name: 'Icon button',
    category: 'Actions',
    description:
      'A round button with one icon: close, more, favorite. It requires an aria-label. Toggles and menu triggers flip to the inverse chip while pressed or open.',
    file: 'icon-button',
    exports: ['IconButton', 'iconButtonVariants'],
    primitive: '@radix-ui/react-slot',
    examples: [
      { name: 'IconButtonVariants', title: 'Variants' },
      {
        name: 'IconButtonToggle',
        title: 'Toggle',
        description:
          'aria-pressed flips it to the inverse chip. Radix triggers do the same through data-state="open".',
      },
      {
        name: 'IconButtonOverlay',
        title: 'On a photo',
        description: 'overlay is dark glass that stays readable on any image.',
        minHeight: 320,
      },
      { name: 'IconButtonSizes', title: 'Sizes' },
    ],
    api: [
      {
        name: 'IconButton',
        extends: 'button',
        props: [
          {
            name: 'aria-label',
            type: 'string',
            required: true,
            description: 'What the button does. Required because the icon alone is silent.',
          },
          {
            name: 'variant',
            type: "'soft' | 'ghost' | 'primary' | 'secondary' | 'outline' | 'overlay' | 'danger'",
            default: "'soft'",
            description: 'Fill. danger stays quiet until hover.',
          },
          { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: '28, 36, 44 or 56px.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Replaces the icon with a spinner.' },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto the single child element.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Accessibility',
        items: [
          'Pair with Tooltip on desktop so sighted mouse users get the label too.',
          'xs and sm are below the 44px touch target: keep them to dense desktop toolbars, or add padding around them.',
        ],
      },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Display',
    description:
      'A small flat caps label for status, counts and plan names. For a tilted label that overlaps an edge, use Sticker.',
    file: 'badge',
    exports: ['Badge', 'badgeVariants'],
    playground: 'BadgePlayground',
    examples: [
      { name: 'BadgeVariants', title: 'Variants' },
      { name: 'BadgeDot', title: 'Status dot', description: 'dot="live" pulses, for work in progress.' },
      { name: 'BadgeInContext', title: 'In a row', layout: 'start' },
    ],
    api: [
      {
        name: 'Badge',
        extends: 'span',
        props: [
          {
            name: 'variant',
            type: "'solid' | 'pink' | 'soft' | 'outline' | 'danger' | 'warn' | 'overlay'",
            default: "'soft'",
            description:
              'solid is the ground’s inverse chip; pink is brand pink everywhere; overlay is dark glass for labels on photos.',
          },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 20, 24 or 28px.' },
          { name: 'dot', type: "boolean | 'live'", description: 'Leading dot in the text color. live pulses.' },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto the single child element.',
          },
        ],
      },
    ],
  },
  {
    slug: 'sticker',
    name: 'Sticker',
    category: 'Display',
    description:
      'A tilted label slapped over the edge of something: “Most picked” on a plan, “-20%” on a price. Stickers keep their own color on any ground, like real ones.',
    file: 'sticker',
    exports: ['Sticker', 'stickerVariants'],
    playground: 'StickerPlayground',
    examples: [
      { name: 'StickerTones', title: 'Tones' },
      {
        name: 'StickerShapes',
        title: 'Shapes',
        description: 'circle for two short lines, burst when it has to shout. One burst per screen.',
      },
      {
        name: 'StickerOnCard',
        title: 'On a card',
        description: 'Position it absolutely so it overlaps the corner.',
        minHeight: 340,
      },
      {
        name: 'StickerMotion',
        title: 'Motion',
        description: 'pop slaps it on at mount. wobble jitters in steps. interactive straightens on hover.',
      },
    ],
    api: [
      {
        name: 'Sticker',
        extends: 'span',
        props: [
          {
            name: 'tone',
            type: "'pink' | 'white' | 'ink' | 'blush'",
            default: "'pink'",
            description: 'Printed color. Doesn’t follow the ground.',
          },
          {
            name: 'shape',
            type: "'pill' | 'circle' | 'burst'",
            default: "'pill'",
            description: 'Outline of the sticker.',
          },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Text size; circle and burst also set the diameter.',
          },
          { name: 'rotate', type: 'number', default: '-4', description: 'Tilt in degrees.' },
          {
            name: 'motion',
            type: "'none' | 'pop' | 'wobble'",
            default: "'none'",
            description: 'Mount or idle animation. Off under reduced motion.',
          },
          {
            name: 'interactive',
            type: 'boolean',
            default: 'false',
            description: 'Straightens and lifts on hover. Use with asChild on a link or button.',
          },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto the single child element.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'One sticker per card, and a few per screen. They lose their pull fast.',
          'Keep the copy to two or three words. A sentence belongs in the card.',
        ],
      },
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: 'Display',
    description: 'Keyboard keys for shortcuts in menus, tooltips and empty states.',
    file: 'kbd',
    exports: ['Kbd', 'KbdGroup'],
    examples: [
      { name: 'KbdShortcut', title: 'Shortcuts' },
      { name: 'KbdInline', title: 'In a sentence', layout: 'start' },
    ],
    api: [
      { name: 'Kbd', extends: 'kbd', props: [] },
      { name: 'KbdGroup', extends: 'span', props: [] },
    ],
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    description:
      'For waits under a few seconds, or next to text that says what is happening. For content that is on its way, show a Skeleton in its shape instead.',
    file: 'spinner',
    exports: ['Spinner', 'spinnerVariants'],
    examples: [
      { name: 'SpinnerSizes', title: 'Sizes' },
      {
        name: 'SpinnerHeart',
        title: 'Heart',
        description: 'A spark running round the logo heart. For branded waits: first load, a render in progress.',
      },
      { name: 'SpinnerWithText', title: 'With a status line', layout: 'start' },
    ],
    api: [
      {
        name: 'Spinner',
        extends: 'svg',
        props: [
          { name: 'variant', type: "'arc' | 'heart'", default: "'arc'", description: 'Shape.' },
          {
            name: 'size',
            type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: '12, 16, 20, 28 or 40px.',
          },
          {
            name: 'label',
            type: 'string',
            description: 'Makes it role="status" with this name. Omit when visible text already says it.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Motion',
        items: [
          'Under reduced motion the spinner keeps turning, three times slower: it is the only sign that something is still happening.',
        ],
      },
    ],
  },
  {
    slug: 'doodle',
    name: 'Doodle',
    category: 'Brand & motion',
    description:
      'Hand-drawn marker shapes: stars, hearts, arrows, circles. The stroke keeps its pixel width at any size, so doodles match the marker notes next to them. They can draw themselves on when they scroll into view.',
    file: 'doodle',
    exports: ['Doodle', 'DOODLES'],
    client: true,
    examples: [
      { name: 'DoodleGallery', title: 'Every doodle', layout: 'stretch' },
      {
        name: 'DoodleDraw',
        title: 'Draw on',
        description: 'draw="mount" draws right away; draw alone waits until it scrolls into view.',
      },
      {
        name: 'DoodleFilled',
        title: 'Filled',
        description: 'Closed shapes can be filled. The fill fades in after the stroke when drawing.',
      },
    ],
    api: [
      {
        name: 'Doodle',
        extends: 'svg',
        props: [
          {
            name: 'kind',
            type: 'DoodleKind',
            required: true,
            description: 'Which shape. See the gallery for names.',
          },
          { name: 'stroke', type: 'number', default: '4', description: 'Stroke width in screen pixels.' },
          {
            name: 'filled',
            type: 'boolean',
            default: 'false',
            description: 'Fill closed shapes with the text color.',
          },
          {
            name: 'draw',
            type: "boolean | 'mount'",
            default: 'false',
            description: 'Draw the stroke once, in view or at mount.',
          },
          { name: 'drawDuration', type: 'number', default: '650', description: 'Draw length in ms.' },
          { name: 'drawDelay', type: 'number', default: '0', description: 'Wait before drawing, in ms.' },
          {
            name: 'title',
            type: 'string',
            description: 'Accessible name. Without it the doodle is hidden from assistive tech.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Doodles annotate. Circle a word, point an arrow at a button, star a plan. They never replace an icon that carries meaning.',
          'Size the stroke to the note beside it: about 0.11em of the Permanent Marker text.',
        ],
      },
    ],
  },
  {
    slug: 'marks',
    name: 'Marks',
    category: 'Brand & motion',
    description:
      'The pen layer on printed type: highlighter swipes, cross-outs, circles, scribbles and margin notes. Colors come from the ground; each can draw itself once in view.',
    file: 'marks',
    exports: ['Highlight', 'Strike', 'Circled', 'Scribbled', 'Underlined', 'Note'],
    client: true,
    examples: [
      { name: 'MarksHeadline', title: 'On a headline', layout: 'start', minHeight: 320 },
      {
        name: 'MarksCorrection',
        title: 'Cross-out and note',
        description: 'The one pattern where the pen talks back: strike the old line, write the new one.',
        layout: 'start',
        ground: 'pink',
        minHeight: 300,
      },
      { name: 'MarksAll', title: 'Every mark', layout: 'start' },
      {
        name: 'MarksDraw',
        title: 'Drawn in view',
        description: 'Scroll the canvas: each mark draws once when most of it is visible.',
        layout: 'start',
      },
    ],
    api: [
      {
        name: 'Highlight · Strike',
        props: [
          {
            name: 'color',
            type: 'string',
            description: 'CSS color. Defaults to the ground’s highlighter (Highlight) or pen (Strike).',
          },
          { name: 'draw', type: 'boolean', default: 'false', description: 'Swipe in once when in view.' },
          { name: 'drawDuration', type: 'number', description: 'Swipe length in ms.' },
        ],
      },
      {
        name: 'Circled · Scribbled · Underlined',
        props: [
          { name: 'color', type: 'string', description: 'CSS color. Defaults to the ground’s doodle color.' },
          { name: 'stroke', type: 'number', default: '4', description: 'Stroke width in px.' },
          { name: 'draw', type: 'boolean', default: 'false', description: 'Draw once when in view.' },
        ],
      },
      {
        name: 'Note',
        extends: 'span',
        props: [
          { name: 'rotate', type: 'number', default: '-4', description: 'Tilt in degrees.' },
          { name: 'color', type: 'string', description: 'CSS color. Defaults to the ground’s pen color.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'One mark per block of type. Two highlights in a headline cancel each other out.',
          'Notes live in footers and final calls to action. Keep them to a short phrase.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'Marks are decoration: struck text is still read out. Put the meaning in the words or in sr-only text.',
        ],
      },
    ],
  },
  {
    slug: 'logo',
    name: 'Logo',
    category: 'Brand & motion',
    description:
      'The Ph♥ttly wordmark in Pirata One with the barbed heart, and the heart alone as a mark. Size with font-size; letters take the text color.',
    file: 'logo',
    exports: ['Logo', 'LogoMark'],
    examples: [
      {
        name: 'LogoOnGrounds',
        title: 'On every ground',
        description: 'Inside a ground the knockout around the heart matches the paint. On pink, use an ink heart.',
        layout: 'stretch',
      },
      { name: 'LogoMarks', title: 'Mark', description: 'The heart alone, bare or on an app-icon tile.' },
    ],
    api: [
      {
        name: 'Logo',
        props: [
          { name: 'heart', type: 'string', default: "'var(--mosh-pink)'", description: 'Heart color.' },
          {
            name: 'className',
            type: 'string',
            description: 'Set the size with text-[…] and the letter color with text-….',
          },
        ],
      },
      {
        name: 'LogoMark',
        extends: 'svg',
        props: [
          { name: 'heart', type: 'string', default: "'var(--mosh-pink)'", description: 'Heart color.' },
          {
            name: 'tile',
            type: 'string',
            description: 'Background color of a rounded app-icon tile behind the heart.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Pirata One is for the wordmark only. Never set headlines or UI in it.',
          'Outside a ground, set --pk-logo-cut to the background color or the knockout shows as a dark halo.',
        ],
      },
    ],
  },
];
