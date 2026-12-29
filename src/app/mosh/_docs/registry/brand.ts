import type { ComponentDoc } from './types';
export const BRAND_DOCS: ComponentDoc[] = [
  {
    slug: 'copy-button',
    name: 'Copy button',
    category: 'Actions',
    description:
      'Copies a prompt, a URL or a code in one tap. The icon turns into a check with a small pop and the label reads “Copied” for a moment, without the button changing width.',
    file: 'copy-button',
    exports: ['CopyButton'],
    client: true,
    examples: [
      {
        name: 'CopySiteUrl',
        title: 'A URL in a field',
        description: 'The value sits next to the button, so people can see what they copy.',
        layout: 'start',
      },
      { name: 'CopyPrompt', title: 'A prompt', layout: 'start' },
      {
        name: 'CopyVariants',
        title: 'Variants and icon only',
        description: 'Icon-only uses the label as its accessible name. overlay sits on photos.',
        minHeight: 300,
      },
    ],
    api: [
      {
        name: 'CopyButton',
        props: [
          {
            name: 'value',
            type: 'string | (() => string)',
            required: true,
            description: 'Text to copy, or a function that returns it at click time.',
          },
          {
            name: 'label',
            type: 'string',
            default: "'Copy'",
            description: 'Visible label, and the accessible name when iconOnly.',
          },
          {
            name: 'copiedLabel',
            type: 'ReactNode',
            default: "'Copied'",
            description: 'Shown after a successful copy.',
          },
          {
            name: 'iconOnly',
            type: 'boolean',
            default: 'false',
            description: 'Render a round IconButton with only the icon.',
          },
          {
            name: 'variant',
            type: "'primary' | 'secondary' | 'outline' | 'soft' | 'ghost' | 'overlay'",
            default: "'soft'",
            description: 'Same looks as Button; overlay is for icon-only on photos.',
          },
          {
            name: 'size',
            type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: 'Button size. Icon-only caps at lg.',
          },
          {
            name: 'timeout',
            type: 'number',
            default: '1600',
            description: 'How long the copied state stays, in ms.',
          },
          { name: 'onCopy', type: '(value: string) => void', description: 'Called after a successful copy.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Blocks copying.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Enter'], action: 'Copies the value' },
      { keys: ['Space'], action: 'Copies the value' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Show the value next to the button. A lone “Copy” with nothing visible asks people to trust it.',
          'Name what gets copied when there is more than one thing: “Copy URL”, “Copy prompt”.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'A polite live region says “Copied to the clipboard”, or that the copy failed and what to do instead.',
          'If the Clipboard API is blocked (some embeds and older browsers), it falls back to the selection copy command, then to an error state with a cross.',
        ],
      },
    ],
  },
  {
    slug: 'marquee',
    name: 'Marquee',
    category: 'Brand & motion',
    description:
      'Content that loops forever: the influencer wall, a row of scenes, a band of plan facts. Speed is in px per second and the loop is measured, so it moves at the same pace whatever you put in it.',
    file: 'marquee',
    playground: 'MarqueePlayground',
    exports: ['Marquee'],
    client: true,
    examples: [
      {
        name: 'MarqueePhotoWall',
        title: 'Influencer wall',
        description:
          'Three columns in opposite directions at different speeds, faded top and bottom. Decorative, so no pause button.',
        layout: 'stretch',
        minHeight: 520,
      },
      {
        name: 'MarqueeScenes',
        title: 'Scene row',
        description: 'Pauses on hover and when focused, with a pause button in the corner.',
        layout: 'stretch',
        minHeight: 320,
      },
      {
        name: 'MarqueeFactsBand',
        title: 'Facts band',
        description:
          'The printed voice on a pink band. It carries information, so it gets a pause button and a label.',
        layout: 'stretch',
        minHeight: 200,
      },
      { name: 'MarqueeDirections', title: 'Opposite directions', layout: 'stretch', minHeight: 200 },
    ],
    api: [
      {
        name: 'Marquee',
        extends: 'div',
        props: [
          {
            name: 'children',
            type: 'ReactNode',
            required: true,
            description: 'The items. They render twice; the copy is hidden from assistive tech and inert.',
          },
          {
            name: 'direction',
            type: "'left' | 'right' | 'up' | 'down'",
            default: "'left'",
            description: 'Travel direction. up and down need a height on the marquee.',
          },
          { name: 'speed', type: 'number', default: '40', description: 'Pixels per second.' },
          { name: 'duration', type: 'number', description: 'Seconds per loop. Overrides speed.' },
          {
            name: 'gap',
            type: 'number | string',
            default: '16',
            description: 'Space between items and between the copies.',
          },
          {
            name: 'pauseOnHover',
            type: 'boolean',
            default: 'false',
            description: 'Hold still under the pointer. Focus inside always pauses.',
          },
          {
            name: 'pauseWhenHidden',
            type: 'boolean',
            default: 'true',
            description: 'Stop animating while off screen.',
          },
          {
            name: 'fade',
            type: 'boolean | number',
            default: 'false',
            description: 'Fade the entry and exit edges; a number sets the length in px.',
          },
          { name: 'paused', type: 'boolean', description: 'Controlled pause.' },
          {
            name: 'onPausedChange',
            type: '(paused: boolean) => void',
            description: 'Called by the pause button.',
          },
          {
            name: 'pauseButton',
            type: 'boolean',
            default: 'false',
            description: 'A pause toggle. Required when the content carries information.',
          },
          {
            name: 'pausePlacement',
            type: "'end' | 'overlay'",
            default: "'end' for left/right, 'overlay' for up/down",
            description:
              'end gives the button its own cell after the track so it never covers text; overlay floats it in the corner.',
          },
          { name: 'label', type: 'string', description: 'Names the region for screen readers.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Focus inside the marquee pauses it' },
      { keys: ['Enter', 'Space'], action: 'On the pause button: pauses or plays' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'One marquee per screen. Two moving rows next to each other fight for the eye; the wall on the homepage is the exception because it is one picture.',
          'Keep facts in a marquee short and repeated elsewhere on the page. Nobody should have to wait for a sentence to come round.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'It moves translate only and stops while off screen.',
          'Under reduced motion it stops, the copy disappears and the row scrolls natively.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'Moving content that lasts more than five seconds needs a way to pause it (WCAG 2.2.2): hover alone doesn’t count, so use pauseButton unless it is purely decorative.',
        ],
      },
    ],
  },
  {
    slug: 'reveal',
    name: 'Reveal',
    category: 'Brand & motion',
    description:
      'Brings blocks into place as they scroll in, or once on load. Pure CSS on the element’s own scroll timeline: no JavaScript, nothing hidden before hydration, and content already on screen is simply there.',
    file: 'reveal',
    exports: ['Reveal', 'RevealStagger'],
    examples: [
      {
        name: 'RevealSteps',
        title: 'Steps on scroll',
        description:
          'Each card finishes moving within about 220px of scroll after it enters, well before mid-screen.',
        layout: 'stretch',
        minHeight: 440,
      },
      { name: 'RevealVariants', title: 'Variants', layout: 'stretch', minHeight: 440 },
      {
        name: 'RevealStaggerGrid',
        title: 'Staggered grid',
        description: 'Children enter one after another; from the sixth on they share a step.',
        layout: 'stretch',
        minHeight: 480,
      },
      {
        name: 'RevealOnMount',
        title: 'On load',
        description:
          'when="mount" plays a timed entrance once. For the first view of a page, not for content further down.',
        layout: 'start',
        minHeight: 420,
      },
    ],
    api: [
      {
        name: 'Reveal',
        extends: 'div (or the element in as)',
        props: [
          {
            name: 'variant',
            type: "'rise' | 'pop' | 'fade' | 'wipe'",
            default: "'rise'",
            description: 'rise: up 40px. pop: a sticker slapped on. fade: opacity. wipe: drawn in from the left.',
          },
          {
            name: 'when',
            type: "'scroll' | 'mount'",
            default: "'scroll'",
            description: 'Scroll-driven, or a timed entrance on load.',
          },
          {
            name: 'distance',
            type: 'number',
            default: '220',
            description: 'scroll: px of scroll the entrance takes.',
          },
          {
            name: 'offset',
            type: 'number',
            default: '0',
            description: 'scroll: start after this many px of scroll.',
          },
          { name: 'delay', type: 'number', default: '0', description: 'mount: wait in ms.' },
          {
            name: 'as',
            type: "'div' | 'section' | 'article' | 'header' | 'footer' | 'aside' | 'ul' | 'ol' | 'li' | 'p' | 'span' | 'figure'",
            default: "'div'",
            description: 'Element to render.',
          },
        ],
      },
      {
        name: 'RevealStagger',
        description: 'Same props as Reveal, applied to each direct child in turn.',
        props: [
          { name: 'stagger', type: 'number', default: '80', description: 'mount: ms between children.' },
          {
            name: 'step',
            type: 'number',
            default: '44',
            description: 'scroll: extra px of scroll between children.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Reveal sections and card rows, not every paragraph. When everything moves, nothing reads as new.',
          'Never on navigation, forms, prices someone is comparing, or anything they came back to read again.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Runs where animation-timeline: view() is supported (Chromium, Safari 26). Elsewhere, and under reduced motion, content simply shows.',
          'Inside a scrolling panel it follows that panel’s scroll, not the page’s.',
        ],
      },
    ],
  },
  {
    slug: 'wave-divider',
    name: 'Wave divider',
    category: 'Brand & motion',
    description:
      'The liquid edge where a section pours up into the one above it: two drifting layers, the section’s color in front and an accent lip behind. It rises tall as it enters the screen and settles as it reaches the top.',
    file: 'wave-divider',
    exports: ['WaveDivider'],
    examples: [
      {
        name: 'WaveBetweenSections',
        title: 'Between sections',
        description: 'The first child of each relative section. Fill and accent come from the section’s ground.',
        layout: 'stretch',
        minHeight: 520,
      },
      {
        name: 'WaveShapes',
        title: 'Shapes',
        description: 'Four outlines. Give neighbouring sections different ones.',
        layout: 'stretch',
        minHeight: 420,
      },
      {
        name: 'WaveColors',
        title: 'Still, custom lip',
        description: 'drift and swell off, white accent.',
        layout: 'stretch',
        minHeight: 300,
      },
    ],
    api: [
      {
        name: 'WaveDivider',
        props: [
          {
            name: 'fill',
            type: 'string',
            default: "'var(--mosh-bg)'",
            description: 'Color of the section the wave belongs to.',
          },
          {
            name: 'accent',
            type: 'string',
            default: "'var(--mosh-accent-display)'",
            description: 'The lip behind the wave.',
          },
          { name: 'variant', type: '0 | 1 | 2 | 3', default: '0', description: 'Wave outline.' },
          { name: 'height', type: 'string', default: "'clamp(48px, 6vw, 104px)'", description: 'Any CSS length.' },
          {
            name: 'drift',
            type: 'boolean',
            default: 'true',
            description: 'Layers slide sideways at different speeds.',
          },
          {
            name: 'swell',
            type: 'boolean',
            default: 'true',
            description: 'Rises on entry, settles near the top, swells with scroll speed under SmoothScroll.',
          },
          { name: 'className', type: 'string', description: 'Extra classes on the wrapper.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Place it first inside a section with position: relative. It overlaps the section above by its own height.',
          'Give the section above bottom padding of about 1.3 × the wave height, so its content stays clear at full swell.',
          'Waves are for page-scale sections on marketing pages. Inside the app, cards and panels meet with plain edges.',
        ],
      },
      {
        title: 'Motion',
        items: ['Under reduced motion the wave is still and flat at its resting height.'],
      },
    ],
  },
  {
    slug: 'checker',
    name: 'Checker',
    category: 'Brand & motion',
    description:
      'The checkerboard from the pop-punk wardrobe, as a band between sections or a block behind a sticker. It can tilt so both ends bleed off the edges, and slide slowly sideways.',
    file: 'checker',
    playground: 'CheckerPlayground',
    exports: ['Checker'],
    examples: [
      { name: 'CheckerBand', title: 'Band between sections', layout: 'stretch', minHeight: 300 },
      {
        name: 'CheckerTilted',
        title: 'Tilted, bleeding off a card',
        description: 'The card clips the band, so only the tilt shows.',
        minHeight: 420,
      },
      {
        name: 'CheckerColors',
        title: 'Colors',
        description: 'brand is ink and pink everywhere; ground takes the ground’s text and paint.',
        layout: 'stretch',
      },
      {
        name: 'CheckerSliding',
        title: 'Sliding',
        description: 'A pure translate on a pseudo-element, one tile per loop.',
        layout: 'stretch',
        minHeight: 200,
      },
    ],
    api: [
      {
        name: 'Checker',
        extends: 'div',
        props: [
          {
            name: 'colors',
            type: "'brand' | 'ground' | [string, string]",
            default: "'brand'",
            description: 'Square colors.',
          },
          { name: 'size', type: 'number', default: '16', description: 'Side of one square in px.' },
          {
            name: 'shape',
            type: "'band' | 'block'",
            default: "'band'",
            description: 'A strip rows squares tall, or fill the box you size.',
          },
          { name: 'rows', type: 'number', default: '2', description: 'Band height in squares.' },
          {
            name: 'tilt',
            type: 'number',
            default: '0',
            description: 'Degrees. A tilted band runs 130% wide; let the parent clip it.',
          },
          {
            name: 'animate',
            type: 'boolean',
            default: 'false',
            description: 'Slide sideways. Off under reduced motion.',
          },
          { name: 'speed', type: 'number', default: '1.6', description: 'Seconds per tile of slide.' },
          { name: 'reverse', type: 'boolean', default: 'false', description: 'Slide the other way.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'One checker per screen, and never behind body text: the pattern makes letters vibrate.',
          'Keep squares at 12 to 20px. Bigger reads as a racing flag, smaller as noise.',
        ],
      },
    ],
  },
  {
    slug: 'burst',
    name: 'Burst',
    category: 'Brand & motion',
    description:
      'A handful of hearts, stars and sparks thrown from a button, a click or a point. They fly, spin, fall and fade in a layer above everything, then remove themselves. For the moment something was made.',
    file: 'burst',
    exports: ['burst', 'useBurst', 'BurstButton'],
    client: true,
    examples: [
      {
        name: 'BurstFirstInfluencer',
        title: 'First influencer created',
        description:
          'Burst when a real milestone lands: the first influencer, a finished purchase. Colors follow the ground under the button.',
        minHeight: 460,
      },
      {
        name: 'BurstFromClick',
        title: 'From a click',
        description: 'Pass the event and it bursts from the pointer. A keyboard click bursts from the control.',
        layout: 'stretch',
        minHeight: 300,
      },
      { name: 'BurstOptionsExample', title: 'Options', description: 'Shapes, cone and power.' },
    ],
    api: [
      {
        name: 'burst(origin, options)',
        description:
          'Fires once. origin is an Element (its center), { x, y } in viewport pixels, or a mouse or pointer event. Also returned by useBurst().',
        props: [
          { name: 'count', type: 'number', default: '18', description: 'Particles.' },
          { name: 'angle', type: 'number', default: '-90', description: 'Direction in degrees; -90 is up.' },
          {
            name: 'spread',
            type: 'number',
            default: '150',
            description: 'Cone width in degrees; 360 goes everywhere.',
          },
          { name: 'power', type: 'number', default: '1', description: 'Launch speed multiplier.' },
          { name: 'gravity', type: 'number', default: '1500', description: 'Downward pull in px/s².' },
          {
            name: 'shapes',
            type: "Array<'heart' | 'star' | 'spark' | 'bolt'>",
            default: "['heart', 'star', 'spark']",
            description: 'Doodle shapes to throw.',
          },
          {
            name: 'colors',
            type: 'string[]',
            description: 'CSS colors. Defaults follow the ground under the origin.',
          },
          {
            name: 'size',
            type: '[number, number]',
            default: '[12, 26]',
            description: 'Particle size range in px.',
          },
          { name: 'duration', type: 'number', default: '1150', description: 'Lifetime in ms.' },
        ],
      },
      {
        name: 'BurstButton',
        extends: 'Button',
        props: [
          {
            name: 'burstOptions',
            type: 'BurstOptions',
            description:
              'Options for the burst fired on each click. It fires after your onClick unless that calls preventDefault.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Milestones only: the first influencer, a plan bought, a first video. A burst on every save turns into noise within a day.',
          'Say what happened in words too. The burst celebrates; it doesn’t inform.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Particles animate transform and opacity with the Web Animations API and are removed when they finish.',
          'Under reduced motion a single heart fades in and out where the burst would start.',
        ],
      },
    ],
  },
  {
    slug: 'number-ticker',
    name: 'Number ticker',
    category: 'Brand & motion',
    description:
      'A number that rolls to its new value digit by digit, like a mechanical counter: up when it grows, down when it shrinks. For balances and prices that change while someone watches.',
    file: 'number-ticker',
    playground: 'NumberTickerPlayground',
    exports: ['NumberTicker'],
    client: true,
    examples: [
      {
        name: 'TickerCredits',
        title: 'Credit balance',
        description:
          'Buy credits and it rolls up; generate and it rolls down. A new leading digit rolls in from zero.',
        layout: 'center',
        minHeight: 320,
      },
      {
        name: 'TickerPrices',
        title: 'Prices',
        description: 'Intl.NumberFormat options for currency. Separators and symbols stay still.',
        layout: 'stretch',
        minHeight: 300,
      },
      {
        name: 'TickerCountUp',
        title: 'Count up once',
        description: 'animateOnMount rolls every digit from zero. Use it once, for a number worth waiting for.',
        minHeight: 320,
      },
    ],
    api: [
      {
        name: 'NumberTicker',
        props: [
          { name: 'value', type: 'number', required: true, description: 'The number to show.' },
          {
            name: 'format',
            type: 'Intl.NumberFormatOptions',
            description: 'Currency, percent, compact notation, fraction digits.',
          },
          { name: 'locale', type: 'string', default: "'en-US'", description: 'Locale for formatting.' },
          {
            name: 'duration',
            type: 'number',
            default: '900',
            description: 'Roll length in ms, on a soft spring.',
          },
          {
            name: 'display',
            type: 'boolean',
            default: 'false',
            description: 'Rethink Sans caps for big numbers.',
          },
          {
            name: 'animateOnMount',
            type: 'boolean',
            default: 'false',
            description: 'Roll every digit up from zero on first render.',
          },
          { name: 'prefix', type: 'string', description: 'Text before the number that doesn’t roll.' },
          { name: 'suffix', type: 'string', description: 'Text after the number that doesn’t roll, e.g. " cr".' },
          {
            name: 'lineHeight',
            type: 'string',
            default: "'1.15em', or '1em' with display",
            description: 'Height of each digit box.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Size it with the parent’s font-size. It inherits color and weight and sits on the text baseline.',
          'Roll numbers people are watching change. Static figures in a table or a sentence should just be text.',
          'Use display for anything that rolls in the UI: DM Sans as loaded has proportional digits, so body-text tickers can space unevenly; Rethink Sans digits are equal width.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'Screen readers hear the value once it settles, through a polite live region, never the digits in between.',
          'Under reduced motion digits swap instantly.',
        ],
      },
    ],
  },
  {
    slug: 'rail',
    name: 'Rail',
    category: 'Brand & motion',
    description:
      'A horizontal row that scrolls and snaps: scenes, prompt ideas, plans on a phone. Swipe on touch, arrow buttons with a pointer, arrow keys when it has focus. Only the edge with more content behind it fades.',
    file: 'rail',
    exports: ['Rail', 'RailViewport', 'RailItem', 'RailControls', 'RailDots'],
    client: true,
    examples: [
      {
        name: 'RailScenes',
        title: 'Scenes with controls',
        description:
          'Controls in the header and dots below. The buttons hide on touch-only devices and when everything fits.',
        layout: 'stretch',
        minHeight: 460,
      },
      {
        name: 'RailPrompts',
        title: 'Chip row',
        description: 'No controls: a short row that a swipe or a shift-scroll covers.',
        minHeight: 200,
      },
      {
        name: 'RailPlans',
        title: 'Plans, centered',
        description: 'snap="center" keeps the current card in the middle with its neighbours peeking.',
        minHeight: 420,
      },
    ],
    api: [
      { name: 'Rail', extends: 'div', description: 'Holds the scroll state the other parts read.', props: [] },
      {
        name: 'RailViewport',
        extends: 'ul',
        props: [
          {
            name: 'label',
            type: 'string',
            required: true,
            description: 'What the row holds, for screen readers.',
          },
          { name: 'snap', type: "'start' | 'center'", default: "'start'", description: 'Where items settle.' },
          { name: 'gap', type: 'number | string', default: '12', description: 'Space between items.' },
          {
            name: 'fade',
            type: 'boolean',
            default: 'true',
            description: 'Fade the edge that hides more content.',
          },
        ],
      },
      {
        name: 'RailItem',
        extends: 'li',
        description: 'One stop. Set its width: w-[72%] sm:w-[260px].',
        props: [],
      },
      {
        name: 'RailControls',
        extends: 'div',
        props: [
          { name: 'size', type: "'xs' | 'sm' | 'md'", default: "'sm'", description: 'IconButton size.' },
          {
            name: 'variant',
            type: "'soft' | 'ghost' | 'outline' | 'overlay'",
            default: "'soft'",
            description: 'IconButton variant.',
          },
        ],
      },
      {
        name: 'RailDots',
        extends: 'div',
        description: 'One dot per page; the current one stretches into a pill.',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Focuses the row' },
      { keys: ['→'], action: 'Scrolls to the next item' },
      { keys: ['←'], action: 'Scrolls to the previous item' },
      { keys: ['Home'], action: 'Scrolls to the start' },
      { keys: ['End'], action: 'Scrolls to the end' },
    ],
    notes: [
      {
        title: 'Responsive',
        items: [
          'Size items so the next one peeks in at every width: a cut-off card is the signal that the row scrolls.',
          'On a wide screen, if all items fit, use a grid instead; the rail hides its controls and dots when nothing scrolls.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The row is focusable and labelled, so keyboard users can reach content off to the side; the focus ring wraps the whole rail.',
          'Scrolling is smooth except under reduced motion, where it jumps.',
        ],
      },
    ],
  },
];
