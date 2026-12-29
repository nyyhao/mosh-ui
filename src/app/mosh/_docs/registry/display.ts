import type { ComponentDoc } from './types';
export const DISPLAY_DOCS: ComponentDoc[] = [
  {
    slug: 'card',
    name: 'Card',
    category: 'Display',
    description:
      'A surface for one idea: a plan, an influencer, a mode. Parts line up on their own: the footer pins to the bottom so buttons align across a row, and media inside the card keeps a concentric corner. Polaroid and Ticket are the two printed shapes.',
    file: 'card',
    exports: [
      'Card',
      'CardHeader',
      'CardKicker',
      'CardTitle',
      'CardAction',
      'CardDescription',
      'CardContent',
      'CardFooter',
      'CardMedia',
      'Polaroid',
      'Ticket',
      'TicketBody',
      'TicketStub',
      'cardVariants',
    ],
    examples: [
      {
        name: 'CardPlans',
        title: 'Plans',
        description:
          'Outline cards on paper, the popular one a nested ink ground with a sticker. No prop changes the button colors: each card’s ground does.',
        ground: 'paper',
        layout: 'stretch',
        minHeight: 560,
      },
      {
        name: 'CardVariants',
        title: 'Variants',
        description:
          'raised for panels, outline for choices, ground for the one that should win, ghost for grouping.',
        layout: 'stretch',
      },
      {
        name: 'CardInteractive',
        title: 'Interactive',
        description:
          'asChild on a link makes the whole card one target. It rises on hover and shows the focus ring.',
        layout: 'stretch',
      },
      {
        name: 'CardInfluencer',
        title: 'Media and actions',
        description: 'Bleed media shares the card’s top corners. CardAction pins to the header’s corner.',
        minHeight: 620,
      },
      {
        name: 'CardPolaroids',
        title: 'Polaroid',
        description: 'A white print with a marker caption, for the one uploaded photo or a before shot.',
        minHeight: 380,
      },
      {
        name: 'CardTickets',
        title: 'Ticket',
        description:
          'A tear-off stub under a perforation. The notches are real cut-outs, so the ground shows through.',
        layout: 'stretch',
      },
    ],
    api: [
      {
        name: 'Card',
        extends: 'div',
        props: [
          {
            name: 'variant',
            type: "'raised' | 'outline' | 'ground' | 'ghost'",
            default: "'raised'",
            description: 'Surface style. ground paints a full nested ground.',
          },
          {
            name: 'ground',
            type: "'ink' | 'pink' | 'paper' | 'white'",
            description: 'The nested ground to paint. Setting it implies variant="ground".',
          },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Padding 16, 22 or 28px (32 from sm) with radius 22, 28 or 34px.',
          },
          {
            name: 'interactive',
            type: 'boolean',
            default: 'false',
            description: 'Hover rise with a pink glow, press feedback and focus ring. Use with asChild.',
          },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto the single child, e.g. a Link.',
          },
        ],
      },
      {
        name: 'CardHeader',
        extends: 'div',
        description: 'Grid for kicker, title and description. Gains a second column when it holds a CardAction.',
        props: [],
      },
      { name: 'CardAction', extends: 'div', description: 'Top-right corner of the header.', props: [] },
      {
        name: 'CardKicker',
        extends: 'p',
        description: 'Small caps label in the ground’s accent text color.',
        props: [],
      },
      {
        name: 'CardTitle',
        extends: 'h3',
        description: 'Display caps. Scales with the card’s width through container queries.',
        props: [
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Render as another heading level.' },
        ],
      },
      { name: 'CardDescription', extends: 'p', props: [] },
      {
        name: 'CardContent',
        extends: 'div',
        description: 'Takes the free height, which pushes the footer down.',
        props: [],
      },
      {
        name: 'CardFooter',
        extends: 'div',
        description: 'Action row pinned to the bottom of the card.',
        props: [],
      },
      {
        name: 'CardMedia',
        extends: 'div',
        description: 'Image or video area; child img and video cover it. Set its aspect ratio with a class.',
        props: [
          {
            name: 'bleed',
            type: 'boolean',
            default: 'false',
            description: 'Run to the card’s top and side edges with the card’s corner radius.',
          },
        ],
      },
      {
        name: 'Polaroid',
        extends: 'figure',
        props: [
          { name: 'caption', type: 'ReactNode', description: 'Marker caption in the bottom strip. A few words.' },
          { name: 'rotate', type: 'number', default: '-2', description: 'Tilt in degrees.' },
          { name: 'lift', type: 'boolean', default: 'false', description: 'Straighten and lift on hover.' },
        ],
      },
      {
        name: 'Ticket',
        extends: 'div',
        props: [
          {
            name: 'ground',
            type: "'ink' | 'pink' | 'paper' | 'white'",
            description: 'Paint the ticket as its own ground. Without it the ticket uses the raised color.',
          },
        ],
      },
      { name: 'TicketBody', extends: 'div', description: 'The main part, above the perforation.', props: [] },
      {
        name: 'TicketStub',
        extends: 'div',
        description: 'The tear-off part under the dashed perforation.',
        props: [],
      },
    ],
    keyboard: [{ keys: ['Tab'], action: 'Moves focus to an interactive card (asChild link) and shows its ring' }],
    notes: [
      {
        title: 'Usage',
        items: [
          'One idea per card. If a card needs two buttons of the same weight, it is two cards.',
          'Use ground="ink" or ground="pink" on the one card that should win a row, like the recommended plan. Never on every card.',
          'An interactive card is a single link. Don’t put other buttons inside it; give those cards a footer instead.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Cards are size containers: titles and inner layouts follow the card’s width, so one card works in a sidebar and a wide grid. It also means a card takes its width from its parent. Put cards in a grid or give them a width; in a flex row with no width they collapse.',
          'Rows of cards should stack below sm. Put the grid breakpoints on the parent, not the card.',
        ],
      },
    ],
  },
  {
    slug: 'media-tile',
    name: 'Media tile',
    category: 'Display',
    description:
      'A photo or video in a grid, with every state a render goes through: generating, saving, failed and ready. Overlay slots hold badges and actions; the tile opens the photo or toggles selection.',
    file: 'media-tile',
    exports: ['MediaTile'],
    client: true,
    examples: [
      {
        name: 'MediaTileStates',
        title: 'States',
        description:
          'Generating shows a sheen and the batch progress, saving is calmer, failed says the credits came back and can offer a retry.',
        layout: 'stretch',
        minHeight: 420,
      },
      {
        name: 'MediaTileGrid',
        title: 'Grid with actions',
        description:
          'Tiles rise in one after another. Overlay actions appear on hover on desktop and stay visible on touch screens.',
        layout: 'stretch',
        minHeight: 520,
      },
      {
        name: 'MediaTileSelect',
        title: 'Selection',
        description: 'In selection mode a tap toggles instead of opening. The photo shrinks inside a pink ring.',
        layout: 'stretch',
        minHeight: 520,
      },
      {
        name: 'MediaTileCaption',
        title: 'Caption and video',
        description:
          'A caption over a bottom gradient, sized by the tile’s width. Videos play muted while in view.',
        layout: 'stretch',
        minHeight: 520,
      },
      {
        name: 'MediaTileAspects',
        title: 'Aspect ratios',
        description: '9:16 for the studio feed, 4:5 for posts, 1:1 and 16:9 where they fit.',
        minHeight: 320,
      },
    ],
    api: [
      {
        name: 'MediaTile',
        extends: 'div',
        props: [
          { name: 'src', type: 'string', description: 'Image URL. Fades and un-blurs in when it has loaded.' },
          { name: 'alt', type: 'string', description: 'Describes the photo and names the open or select button.' },
          {
            name: 'video',
            type: 'string',
            description: 'Video URL. Muted and looped; when it plays is set by playback.',
          },
          {
            name: 'playback',
            type: "'in-view' | 'hover' | 'off'",
            default: "'in-view'",
            description:
              'in-view plays while a third is on screen (a few hero tiles). hover plays only under a mouse and shows the first frame otherwise, so a big grid never downloads every file. off shows the still.',
          },
          { name: 'poster', type: 'string', description: 'Still frame shown before the video plays.' },
          {
            name: 'media',
            type: 'ReactNode',
            description:
              'Your own media element instead of src or video: an image that retries expired URLs, a video with controls. The tile keeps its states, slots and selection.',
          },
          {
            name: 'aspect',
            type: "'9/16' | '4/5' | '3/4' | '2/3' | '1/1' | '3/2' | '16/9'",
            default: "'9/16'",
            description: 'Shape of the tile.',
          },
          {
            name: 'radius',
            type: "'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: 'Corner radius 12, 16, 22 or 28px.',
          },
          {
            name: 'status',
            type: "'ready' | 'loading' | 'saving' | 'failed'",
            default: "'ready'",
            description: 'Render state.',
          },
          { name: 'loadingLabel', type: 'ReactNode', description: 'Replaces “Generating…” or “Saving…”.' },
          {
            name: 'progress',
            type: 'ReactNode',
            description: 'Second line under the loading label, e.g. “2 of 6”.',
          },
          {
            name: 'failedTitle',
            type: 'ReactNode',
            default: '“Couldn’t render this one”',
            description: 'Headline on a failed tile.',
          },
          {
            name: 'failedMessage',
            type: 'ReactNode',
            default: '“Credits refunded automatically”',
            description: 'Line under the headline.',
          },
          { name: 'failedAction', type: 'ReactNode', description: 'A retry button or similar.' },
          { name: 'topStart', type: 'ReactNode', description: 'Top-left slot for a badge or sticker.' },
          { name: 'topEnd', type: 'ReactNode', description: 'Top-right slot for overlay icon buttons.' },
          {
            name: 'bottomStart',
            type: 'ReactNode',
            description: 'Bottom-left slot, shown in every state: a quick action or a status line.',
          },
          { name: 'bottomEnd', type: 'ReactNode', description: 'Bottom-right slot, shown in every state.' },
          {
            name: 'caption',
            type: '{ title: ReactNode; dek?: ReactNode }',
            description: 'Title and one line over a bottom gradient.',
          },
          { name: 'onOpen', type: '() => void', description: 'Makes the tile a button that opens the photo.' },
          {
            name: 'openLabel',
            type: 'string',
            description: 'Accessible name for the open button. Defaults to “Open: alt”.',
          },
          {
            name: 'selectable',
            type: 'boolean',
            default: 'false',
            description: 'Selection mode: taps toggle selected.',
          },
          { name: 'selected', type: 'boolean', default: 'false', description: 'Selected state (controlled).' },
          {
            name: 'onSelectedChange',
            type: '(selected: boolean) => void',
            description: 'Called with the new state when the tile is tapped in selection mode.',
          },
          { name: 'appear', type: 'boolean', default: 'false', description: 'Rise into the grid on mount.' },
          {
            name: 'appearIndex',
            type: 'number',
            default: '0',
            description: 'Position in the batch; staggers the entrance by 45ms each, up to 8.',
          },
          {
            name: 'imgProps',
            type: "Omit<ComponentProps<'img'>, 'src' | 'alt'>",
            description: 'Extra img attributes: sizes, loading, decoding.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves to the tile, then to its overlay actions' },
      { keys: ['Enter', 'Space'], action: 'Opens the photo, or toggles it in selection mode' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Keep one tile per frame in the batch, including failed ones, so the grid never reflows when a render lands.',
          'A failed tile should say what happened to the credits. The default message does.',
          'Put at most two overlay actions on a tile. Everything else belongs in a menu behind the more button.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The tile’s button takes its name from alt, so write alt text that tells photos apart.',
          'Loading tiles are a live status: “Generating…” is announced once, not on every frame.',
          'Selection uses aria-pressed, so screen readers say “selected” and “not selected”.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Images fade and un-blur in over 500ms and zoom to 103% on hover. Under reduced motion they appear at once, the hover zoom is off and videos stay paused on their poster.',
        ],
      },
    ],
  },
  {
    slug: 'table',
    name: 'Table',
    category: 'Display',
    description:
      'Rows of data that stay readable on a phone. The table scrolls sideways inside its frame, the edge with more to see fades, and the first column can stay pinned. Boxed is the plan comparison frame.',
    file: 'table',
    exports: [
      'Table',
      'TableHeader',
      'TableBody',
      'TableFooter',
      'TableRow',
      'TableHead',
      'TableCell',
      'TableCaption',
      'TableCheck',
    ],
    examples: [
      {
        name: 'TableCompare',
        title: 'Plan comparison',
        description: 'Boxed, with the recommended column highlighted from header to last row.',
        ground: 'paper',
        layout: 'stretch',
      },
      {
        name: 'TableSortable',
        title: 'Sortable',
        description: 'Sortable headers are buttons with aria-sort on the column. Credits and date sort here.',
        layout: 'stretch',
      },
      {
        name: 'TableStickyColumn',
        title: 'Sticky first column',
        description:
          'Narrow the window: the influencer column stays put and throws a shadow once the rest scrolls under it.',
        layout: 'stretch',
      },
    ],
    api: [
      {
        name: 'Table',
        extends: 'table',
        props: [
          {
            name: 'variant',
            type: "'plain' | 'boxed'",
            default: "'plain'",
            description: 'boxed draws a 2px frame with a 26px radius on the raised color.',
          },
          {
            name: 'density',
            type: "'comfortable' | 'compact'",
            default: "'comfortable'",
            description: 'Row padding 14px or 8px.',
          },
          {
            name: 'stickyFirstColumn',
            type: 'boolean',
            default: 'false',
            description: 'Pin the first column while the rest scrolls sideways.',
          },
          {
            name: 'minWidth',
            type: 'number',
            description: 'Width in px below which the table scrolls instead of squeezing.',
          },
          { name: 'containerClassName', type: 'string', description: 'Classes for the outer frame.' },
        ],
      },
      { name: 'TableHeader', extends: 'thead', props: [] },
      { name: 'TableBody', extends: 'tbody', props: [] },
      { name: 'TableFooter', extends: 'tfoot', props: [] },
      { name: 'TableRow', extends: 'tr', description: 'Set data-state="selected" to tint a row.', props: [] },
      {
        name: 'TableHead',
        extends: 'th',
        props: [
          {
            name: 'sort',
            type: "'asc' | 'desc' | false",
            description: 'Current sort. With onSort, the header becomes a sort button and sets aria-sort.',
          },
          { name: 'onSort', type: '() => void', description: 'Called when the sort button is pressed.' },
          {
            name: 'highlight',
            type: 'boolean',
            default: 'false',
            description: 'The recommended column’s header, in the ground’s secondary fill.',
          },
          {
            name: 'align',
            type: "'start' | 'center' | 'end'",
            default: "'start'",
            description: 'Text alignment. Numbers go end.',
          },
          {
            name: 'scope',
            type: "'col' | 'row'",
            default: "'col'",
            description: 'Use row for the first cell of a body row.',
          },
        ],
      },
      {
        name: 'TableCell',
        extends: 'td',
        props: [
          {
            name: 'highlight',
            type: 'boolean',
            default: 'false',
            description: 'Tint the cell to carry a highlighted column down.',
          },
          {
            name: 'align',
            type: "'start' | 'center' | 'end'",
            default: "'start'",
            description: 'Text alignment.',
          },
        ],
      },
      {
        name: 'TableCaption',
        extends: 'caption',
        description: 'Say what the table is. Use sr-only on boxed tables.',
        props: [],
      },
      {
        name: 'TableCheck',
        props: [
          {
            name: 'value',
            type: 'boolean | ReactNode',
            required: true,
            description: 'true draws a check, false a dash, anything else shows as text.',
          },
          { name: 'yesLabel', type: 'string', default: "'Included'", description: 'Screen reader text for true.' },
          {
            name: 'noLabel',
            type: 'string',
            default: "'Not included'",
            description: 'Screen reader text for false.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves to sort buttons in the header' },
      { keys: ['Enter', 'Space'], action: 'Sorts by that column, or flips the direction' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Right-align numbers and use tabular figures so columns line up digit by digit.',
          'A comparison needs a highlighted column only when there is a recommendation. Otherwise leave every column equal.',
          'More than seven columns on a phone is a list, not a table.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Set minWidth to the narrowest width where the table still reads. Below it the table scrolls inside its frame and the page never scrolls sideways.',
          'The edge fade and the sticky shadow follow the scroll position with scroll-driven CSS; browsers without it just scroll.',
          'The pinned column paints the ground behind it. Inside a card, set --mosh-table-paint on containerClassName to the card’s color so the column matches.',
        ],
      },
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Display',
    description:
      'Questions that open in place. The plus turns into an × with a small overshoot and the answer opens on a spring. Use it for FAQs and optional detail, never for steps a person has to finish.',
    file: 'accordion',
    exports: ['Accordion', 'AccordionItem', 'AccordionTrigger', 'AccordionContent'],
    primitive: '@radix-ui/react-accordion',
    client: true,
    examples: [
      {
        name: 'AccordionFaq',
        title: 'FAQ',
        description: 'Hairline rows, one answer open at a time.',
        layout: 'stretch',
        minHeight: 440,
      },
      {
        name: 'AccordionCards',
        title: 'Cards',
        description: 'Each question is its own card; the open one gets a filled header.',
        layout: 'stretch',
        minHeight: 460,
      },
      {
        name: 'AccordionMultiple',
        title: 'Several open',
        description: 'type="multiple" for reference content where people compare answers.',
        layout: 'stretch',
        minHeight: 420,
      },
    ],
    api: [
      {
        name: 'Accordion',
        extends: 'Radix Accordion.Root',
        props: [
          {
            name: 'type',
            type: "'single' | 'multiple'",
            required: true,
            description: 'One open item at a time, or any number.',
          },
          {
            name: 'variant',
            type: "'lines' | 'cards'",
            default: "'lines'",
            description: 'Hairline rows or separate cards.',
          },
          {
            name: 'collapsible',
            type: 'boolean',
            default: 'false',
            description: 'With type="single", lets the open item close again.',
          },
          { name: 'defaultValue', type: 'string | string[]', description: 'Open items on first render.' },
          { name: 'value / onValueChange', type: 'string | string[]', description: 'Controlled open items.' },
        ],
      },
      {
        name: 'AccordionItem',
        extends: 'Radix Accordion.Item',
        props: [{ name: 'value', type: 'string', required: true, description: 'Unique id of the item.' }],
      },
      {
        name: 'AccordionTrigger',
        extends: 'Radix Accordion.Trigger',
        description: 'The question. Rendered inside an h3.',
        props: [],
      },
      {
        name: 'AccordionContent',
        extends: 'Radix Accordion.Content',
        description: 'The answer. className goes to the inner text block.',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Enter', 'Space'], action: 'Opens or closes the focused item' },
      { keys: ['↓', '↑'], action: 'Moves focus to the next or previous question' },
      { keys: ['Home', 'End'], action: 'Moves focus to the first or last question' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Write triggers as the question a person would ask, and answer it in the first sentence.',
          'If most people need the answer, don’t fold it: show it.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Opening uses the soft spring (500ms), closing a quick 200ms ease-in. Under reduced motion both are instant.',
        ],
      },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Display',
    description:
      'A face: the photo when there is one, initials on brand pink when there isn’t or when it fails to load. Squircles are for AI influencers, circles for people. A pink arc sweeps around an influencer whose photos are rendering.',
    file: 'avatar',
    exports: ['Avatar', 'AvatarGroup', 'avatarVariants'],
    client: true,
    examples: [
      { name: 'AvatarSizes', title: 'Sizes', description: '24, 32, 40, 56 and 80px.' },
      {
        name: 'AvatarFallbacks',
        title: 'Fallbacks and shapes',
        description:
          'Avatars fall back to initials when the image is missing or fails to load. fallback swaps in an icon.',
      },
      {
        name: 'AvatarStatus',
        title: 'Status and generating',
        description: 'A presence dot, and the generating ring for influencers with a render in progress.',
        minHeight: 300,
      },
      {
        name: 'AvatarGroups',
        title: 'Group',
        description: 'Overlap with a ring in the surface color and a +N counter after max.',
      },
      {
        name: 'AvatarRail',
        title: 'Influencer rail',
        description: 'The studio’s top rail: squircles with first names, the picked one ringed in pink.',
        layout: 'start',
        minHeight: 200,
      },
    ],
    api: [
      {
        name: 'Avatar',
        extends: 'span',
        props: [
          {
            name: 'name',
            type: 'string',
            required: true,
            description: 'Used for the initials and the accessible name.',
          },
          { name: 'src', type: 'string | null', description: 'Photo URL. Falls back to initials on error.' },
          {
            name: 'size',
            type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: '24, 32, 40, 56 or 80px.',
          },
          {
            name: 'shape',
            type: "'circle' | 'squircle'",
            default: "'circle'",
            description: 'Squircle for AI influencers.',
          },
          {
            name: 'status',
            type: "'online' | 'busy' | 'offline'",
            description: 'Presence dot in the corner, included in the accessible name.',
          },
          {
            name: 'generating',
            type: 'boolean',
            default: 'false',
            description: 'Pink arc sweeping around the avatar. A static dashed ring under reduced motion.',
          },
          { name: 'fallback', type: 'ReactNode', description: 'Shown instead of initials, e.g. an icon.' },
          {
            name: 'image',
            type: 'ReactNode',
            description:
              'Your own image element instead of src, e.g. one that picks a thumbnail size or retries expired URLs. Fills the avatar over the initials.',
          },
          {
            name: 'selected',
            type: 'boolean',
            default: 'false',
            description: 'The current or chosen face: a pink ring with a gap.',
          },
        ],
      },
      {
        name: 'AvatarGroup',
        extends: 'div',
        props: [
          {
            name: 'size',
            type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: 'Size for every avatar in the group.',
          },
          { name: 'shape', type: "'circle' | 'squircle'", description: 'Shape for every avatar in the group.' },
          { name: 'max', type: 'number', description: 'Show this many, then a +N counter.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'On a raised surface, set --mosh-avatar-ring to the surface color so stacked rings match it: className="[--mosh-avatar-ring:var(--mosh-raised)]".',
          'Use the generating ring only while a render for that influencer is actually running.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'Each avatar is one image with a name, status and render state in its label, so a group reads as a list of names instead of a row of initials.',
        ],
      },
    ],
  },
  {
    slug: 'stat',
    name: 'Stat',
    category: 'Display',
    description:
      'One number that matters, in the printed voice: credits left, photos this month. A delta badge says which way it moved and whether that is good.',
    file: 'stat',
    exports: ['Stat', 'StatGroup'],
    examples: [
      {
        name: 'StatCredits',
        title: 'Single stat',
        description: 'Label, value, unit, delta and one line of context.',
      },
      {
        name: 'StatRow',
        title: 'Group',
        description:
          'Two columns on a phone, one row with hairlines when the group is wide enough. Fewer failed renders is good news, so that delta is pink.',
        layout: 'stretch',
      },
      {
        name: 'StatLarge',
        title: 'Large',
        description: 'For the one number a section is about.',
        layout: 'start',
      },
    ],
    api: [
      {
        name: 'Stat',
        extends: 'dl',
        props: [
          {
            name: 'label',
            type: 'ReactNode',
            required: true,
            description: 'What is counted. Rendered as the term.',
          },
          {
            name: 'value',
            type: 'ReactNode',
            required: true,
            description: 'The number, formatted. Pass a NumberTicker to animate changes.',
          },
          { name: 'unit', type: 'ReactNode', description: 'Small text after the value.' },
          {
            name: 'delta',
            type: "{ value: ReactNode; direction: 'up' | 'down' | 'flat'; positive?: boolean; label?: string }",
            description: 'Change badge. positive defaults to up; label is read out after the value.',
          },
          { name: 'hint', type: 'ReactNode', description: 'One line of context under the value.' },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Value size; grows with the stat’s width.',
          },
        ],
      },
      {
        name: 'StatGroup',
        extends: 'div',
        props: [
          {
            name: 'columns',
            type: '2 | 3 | 4',
            default: '4',
            description: 'Columns once the group is wide enough. Phones always get two.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Show a number only when it helps a decision: credits before a big render, failures after one.',
          'Give context in the hint (of how much, since when) instead of a second number.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'The value grows with the stat’s own width, not the screen’s. Inside a StatGroup or a grid that just works; alone in a flex row, give the stat a width.',
        ],
      },
    ],
  },
  {
    slug: 'empty-state',
    name: 'Empty state',
    category: 'Display',
    description:
      'What a list, grid or search shows when there’s nothing in it: a drawn doodle, what goes here, and the one action that puts it there.',
    file: 'empty-state',
    exports: ['EmptyState', 'emptyStateVariants'],
    examples: [
      {
        name: 'EmptyLibrary',
        title: 'First run',
        description: 'Dashed frame: this is where your influencers will go.',
        layout: 'stretch',
        minHeight: 420,
      },
      {
        name: 'EmptyFirstShoot',
        title: 'Pointing at the fix',
        description: 'The arrow points toward the composer that fills the space.',
        layout: 'stretch',
        minHeight: 320,
      },
      {
        name: 'EmptySearch',
        title: 'No results',
        description: 'Repeat the query and offer the way out.',
        layout: 'stretch',
        minHeight: 340,
      },
      {
        name: 'EmptyInPanel',
        title: 'In a side panel',
        description: 'size="sm" for narrow panels. Actions go full width when the container is under 320px.',
        minHeight: 380,
      },
    ],
    api: [
      {
        name: 'EmptyState',
        extends: 'div',
        props: [
          { name: 'title', type: 'ReactNode', required: true, description: 'What is missing, in a few words.' },
          {
            name: 'description',
            type: 'ReactNode',
            description: 'One sentence: why it is empty and what fills it.',
          },
          {
            name: 'actions',
            type: 'ReactNode',
            description: 'Buttons. The first should be the action that fills the space.',
          },
          {
            name: 'doodle',
            type: 'DoodleKind',
            default: "'heart-barbed'",
            description: 'Drawn shape above the title.',
          },
          { name: 'illustration', type: 'ReactNode', description: 'Replaces the doodle.' },
          {
            name: 'draw',
            type: 'boolean',
            default: 'true',
            description: 'Draw the doodle on when it scrolls into view.',
          },
          {
            name: 'variant',
            type: "'plain' | 'dashed'",
            default: "'plain'",
            description: 'dashed draws a frame around the whole state.',
          },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'sm for side panels and popovers.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Say what goes here and how it gets here. “No influencers yet” plus “Upload a face” beats “Nothing to see”.',
          'One primary action. A second, quieter one only when there are two real ways in.',
          'For a search, put the query in the title so people can see what they typed.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'An empty state fills its parent’s width and adapts to it: actions stack full width under 320px. Give its parent a width; in a shrink-to-fit flex row it collapses.',
        ],
      },
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'Display',
    description:
      'A divider between groups: a hairline, a marker scribble, or a line with a word in the middle. Try spacing first.',
    file: 'separator',
    exports: ['Separator'],
    examples: [
      {
        name: 'SeparatorBasics',
        title: 'Horizontal and vertical',
        description: 'Between blocks of text, and between groups of actions in a toolbar.',
        layout: 'start',
      },
      {
        name: 'SeparatorScribble',
        title: 'Scribble',
        description: 'A marker squiggle between sections of a marketing block.',
      },
      {
        name: 'SeparatorLabel',
        title: 'With a label',
        description: 'The “or” between sign-in options.',
        ground: 'paper',
      },
    ],
    api: [
      {
        name: 'Separator',
        extends: 'div',
        props: [
          {
            name: 'orientation',
            type: "'horizontal' | 'vertical'",
            default: "'horizontal'",
            description: 'Vertical separators stretch to the row’s height.',
          },
          {
            name: 'variant',
            type: "'line' | 'strong' | 'scribble'",
            default: "'line'",
            description: 'Hairline, heavier hairline, or marker squiggle (horizontal only).',
          },
          { name: 'label', type: 'ReactNode', description: 'Text in the middle of a horizontal line.' },
          {
            name: 'decorative',
            type: 'boolean',
            default: 'true',
            description: 'Hidden from assistive tech. Set false to expose role="separator".',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: ['Keep scribbles to marketing and empty space. In dense app UI use the hairline.'],
      },
    ],
  },
];
