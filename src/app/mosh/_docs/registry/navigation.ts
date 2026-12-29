import type { ComponentDoc } from './types';
export const NAVIGATION_DOCS: ComponentDoc[] = [
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description:
      'Switches between views that share one spot on the screen: library filters, settings panes, the same data two ways. An inverse chip or a marker stroke slides to the active tab. For moving between pages, use Nav list or links.',
    file: 'tabs',
    exports: ['Tabs', 'TabsList', 'TabsTrigger', 'TabsContent'],
    primitive: '@radix-ui/react-tabs',
    client: true,
    examples: [
      {
        name: 'TabsLibrary',
        title: 'Pill with counts',
        description: 'The default. Counts tell people what is behind a tab before they open it.',
        layout: 'stretch',
        minHeight: 380,
      },
      {
        name: 'TabsSections',
        title: 'Underline',
        description: 'A marker stroke under the active label, on a hairline. Quieter, for page-level views.',
        layout: 'stretch',
        minHeight: 220,
      },
      {
        name: 'TabsOverflow',
        title: 'More tabs than room',
        description:
          'The list scrolls sideways, fades the edge that has more, and scrolls the active tab into view. Use the arrow keys to watch it follow.',
        layout: 'stretch',
        minHeight: 220,
      },
      {
        name: 'TabsControlled',
        title: 'Controlled',
        description: 'Pass value and onValueChange when something outside the tabs picks the view.',
        layout: 'stretch',
        minHeight: 240,
      },
    ],
    api: [
      {
        name: 'Tabs',
        extends: 'Radix Tabs.Root',
        props: [
          { name: 'defaultValue', type: 'string', description: 'Tab open at first, when uncontrolled.' },
          { name: 'value', type: 'string', description: 'Open tab, when controlled.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Called when a tab is picked.' },
          {
            name: 'variant',
            type: "'pill' | 'underline'",
            default: "'pill'",
            description: 'Sliding inverse chip on a track, or a marker stroke under the label.',
          },
          {
            name: 'size',
            type: "'sm' | 'md'",
            default: "'md'",
            description: 'Trigger height and text size. Grows on touch screens.',
          },
          {
            name: 'activationMode',
            type: "'automatic' | 'manual'",
            default: "'automatic'",
            description:
              'manual opens a tab on Enter or Space instead of on focus. Use it when a panel is slow to render.',
          },
        ],
      },
      {
        name: 'TabsList',
        extends: 'Radix Tabs.List',
        description: 'The row of triggers inside a horizontal scroller. Give it an aria-label.',
        props: [
          {
            name: 'loop',
            type: 'boolean',
            default: 'true',
            description: 'Arrow keys wrap from the last tab to the first.',
          },
        ],
      },
      {
        name: 'TabsTrigger',
        extends: 'Radix Tabs.Trigger',
        props: [
          { name: 'value', type: 'string', required: true, description: 'Matches a TabsContent value.' },
          { name: 'icon', type: 'ReactNode', description: 'Leading icon, sized to 16px.' },
          {
            name: 'count',
            type: 'ReactNode',
            description: 'Trailing count in a small pill that follows the active state.',
          },
          { name: 'disabled', type: 'boolean', description: 'Skipped by the arrow keys.' },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description:
              'Render as your one child, e.g. a next/link for tabs that change the URL. The indicator and count move inside it.',
          },
        ],
      },
      {
        name: 'TabsContent',
        extends: 'Radix Tabs.Content',
        props: [
          { name: 'value', type: 'string', required: true, description: 'The trigger that opens it.' },
          {
            name: 'forceMount',
            type: 'true',
            description: 'Keep the panel mounted while hidden, e.g. to preserve a scroll position.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves focus to the active trigger, then into the open panel' },
      { keys: ['←', '→'], action: 'Moves to the previous or next tab and opens it' },
      { keys: ['Home', 'End'], action: 'Moves to the first or last tab' },
      { keys: ['Enter', 'Space'], action: 'Opens the focused tab when activationMode is manual' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Two to seven tabs, labelled with nouns: Photos, Videos, Favorites.',
          'Every tab shows the same kind of thing. If one tab starts a flow or leaves the page, it is a button or a link.',
          'Keep the open tab in the URL when people will want to share or come back to it.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'The list never wraps. On a phone it scrolls sideways with a fade on the side that has more.',
          'Triggers grow to 40px on touch screens; size sm is for dense desktop panels.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'The indicator slides with a snappy spring. With reduced motion it jumps, and panels appear without the fade.',
        ],
      },
    ],
  },
  {
    slug: 'breadcrumbs',
    name: 'Breadcrumbs',
    category: 'Navigation',
    description:
      'Shows where a page sits and gets people one level up: Assets / Beach day / Photo 4. Put it above the page title. Pass items for the automatic version, which folds the middle on phones.',
    file: 'breadcrumbs',
    exports: [
      'Breadcrumbs',
      'BreadcrumbList',
      'BreadcrumbItem',
      'BreadcrumbLink',
      'BreadcrumbPage',
      'BreadcrumbSeparator',
      'BreadcrumbEllipsis',
    ],
    primitive: '@radix-ui/react-slot',
    examples: [
      {
        name: 'BreadcrumbsComposed',
        title: 'Composed',
        description: 'Build the trail from parts when a step needs its own markup.',
        minHeight: 180,
      },
      {
        name: 'BreadcrumbsItems',
        title: 'From items',
        description:
          'Pass the trail as data. Below 640px the middle steps fold into an ellipsis; screen readers still hear every step.',
        minHeight: 180,
      },
      {
        name: 'BreadcrumbsHeader',
        title: 'In a page header',
        description: 'Above the title, with the page actions on the right.',
        layout: 'stretch',
        minHeight: 240,
      },
    ],
    api: [
      {
        name: 'Breadcrumbs',
        extends: 'nav',
        props: [
          {
            name: 'items',
            type: '{ label: ReactNode; href?: string }[]',
            description: 'Render the whole trail from data. The last entry is the current page.',
          },
          {
            name: 'aria-label',
            type: 'string',
            default: "'Breadcrumb'",
            description: 'Name of the navigation landmark.',
          },
        ],
      },
      { name: 'BreadcrumbList', extends: 'ol', props: [] },
      { name: 'BreadcrumbItem', extends: 'li', props: [] },
      {
        name: 'BreadcrumbLink',
        extends: 'a',
        props: [
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge onto a next/link Link.' },
        ],
      },
      {
        name: 'BreadcrumbPage',
        extends: 'span',
        description: 'The current page. Carries aria-current="page".',
        props: [],
      },
      {
        name: 'BreadcrumbSeparator',
        extends: 'li',
        description: 'A tilted slash in the accent color. Pass children for another mark.',
        props: [],
      },
      {
        name: 'BreadcrumbEllipsis',
        extends: 'span',
        description: 'Decorative stand-in for folded steps.',
        props: [],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Start at the section, not at Home: the sidebar already says where home is.',
          'The last crumb is the page you are on and is never a link.',
          'Skip breadcrumbs on pages one level deep. A back link does the job.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'It is a nav landmark named "Breadcrumb", with an ordered list inside. Separators are hidden from screen readers.',
        ],
      },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    description:
      'Pages through a long list: 40px pills with the current page in the primary color and ellipses where runs fold. Below 640px it becomes “Page 3 of 12” between two arrows. Works with buttons or with links.',
    file: 'pagination',
    exports: ['Pagination', 'usePaginationRange'],
    examples: [
      {
        name: 'PaginationControlled',
        title: 'Buttons',
        description: 'onPageChange for lists that load in place.',
        layout: 'stretch',
        minHeight: 200,
      },
      {
        name: 'PaginationLong',
        title: 'Long lists',
        description:
          'siblings sets how many pages show around the current one. The row keeps its length as you move, so buttons stay under the cursor.',
        minHeight: 160,
      },
      {
        name: 'PaginationLinks',
        title: 'Links',
        description:
          'getHref renders real links, so each page has a URL people can share and crawlers can follow.',
        minHeight: 160,
      },
    ],
    api: [
      {
        name: 'Pagination',
        extends: 'nav',
        props: [
          { name: 'page', type: 'number', required: true, description: 'Current page, from 1.' },
          {
            name: 'pageCount',
            type: 'number',
            required: true,
            description: 'Total pages. Renders nothing for one page or fewer.',
          },
          { name: 'onPageChange', type: '(page: number) => void', description: 'Buttons mode.' },
          {
            name: 'getHref',
            type: '(page: number) => string',
            description: 'Links mode. Wins over onPageChange.',
          },
          {
            name: 'siblings',
            type: 'number',
            default: '1',
            description: 'Pages shown on each side of the current page.',
          },
          { name: 'boundaries', type: 'number', default: '1', description: 'Pages always shown at each end.' },
        ],
      },
      {
        name: 'usePaginationRange',
        description: 'A pure function, safe in server components, for building your own pagination markup.',
        props: [
          {
            name: 'page · pageCount · siblings · boundaries',
            type: 'number',
            description: 'Same meaning as on Pagination.',
          },
          {
            name: '(return value)',
            type: "Array<number | 'start-ellipsis' | 'end-ellipsis'>",
            description: 'The entries to render, in order.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves through previous, the page numbers and next. Disabled ends are skipped.' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'For photo grids people browse, prefer loading more as they scroll. Pagination suits tables and search results, where position matters.',
          'Say what is on the page next to it: “Photos 25–36 of 140”.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The current page carries aria-current="page". Every button is named “Page 3”, and the arrows “Previous page” and “Next page”.',
        ],
      },
    ],
  },
  {
    slug: 'steps',
    name: 'Steps',
    category: 'Navigation',
    description:
      'A short ordered flow the user goes through once: upload a face, pick a scene, generate. Done steps fill with the primary color and a drawn check; the connector fills in behind them. It lays itself out as a column or a row from the width of its container.',
    file: 'steps',
    exports: ['Steps', 'Step'],
    client: true,
    examples: [
      {
        name: 'StepsOnboarding',
        title: 'Onboarding',
        description:
          'current is the index of the step in progress. Move it and watch the connector fill. On a phone the row turns into a column by itself.',
        layout: 'stretch',
        minHeight: 280,
      },
      {
        name: 'StepsVertical',
        title: 'Vertical',
        description: 'Pin the orientation for side panels and phone flows with longer descriptions.',
        layout: 'stretch',
        minHeight: 360,
      },
      {
        name: 'StepsContainer',
        title: 'Fits its container',
        description:
          'orientation="auto" (the default) reads the container, not the window: the same component is a column in a 280px sidebar and a row in a wide column. On a phone both are columns.',
        layout: 'stretch',
        minHeight: 420,
      },
    ],
    api: [
      {
        name: 'Steps',
        extends: 'ol',
        props: [
          {
            name: 'current',
            type: 'number',
            required: true,
            description: 'Index of the step in progress, from 0. Pass the step count when every step is done.',
          },
          {
            name: 'orientation',
            type: "'auto' | 'horizontal' | 'vertical'",
            default: "'auto'",
            description: 'auto is a column until the container is 36rem wide, then a row.',
          },
          { name: 'aria-label', type: 'string', default: "'Progress'", description: 'Name of the list.' },
        ],
      },
      {
        name: 'Step',
        extends: 'li',
        props: [
          {
            name: 'title',
            type: 'ReactNode',
            required: true,
            description: 'What happens in this step, as a short verb phrase.',
          },
          { name: 'description', type: 'ReactNode', description: 'One line of detail.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Three to five steps. More than that is a checklist, not a flow.',
          'Steps show progress; they are not buttons. Put Back and Next where the step content is.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The step in progress has aria-current="step", and every title ends with its state for screen readers: done, in progress or not started.',
        ],
      },
    ],
  },
  {
    slug: 'nav-list',
    name: 'Nav list',
    category: 'Navigation',
    description:
      'The app sidebar: section kickers, one pill per destination, the open page in the primary color. It folds into a 44px icon rail with labels kept for screen readers and hover titles.',
    file: 'nav-list',
    exports: ['NavList', 'NavGroup', 'NavItem'],
    primitive: '@radix-ui/react-slot',
    client: true,
    examples: [
      {
        name: 'NavListSidebar',
        title: 'Sidebar',
        description: 'Groups with kickers, counts and a badge. Click around: active follows.',
        layout: 'start',
        minHeight: 420,
      },
      {
        name: 'NavListCollapsed',
        title: 'Collapsed rail',
        description:
          'collapsed keeps every item and label, as an icon rail. A dot stands in for counts and badges.',
        layout: 'start',
        minHeight: 440,
      },
      {
        name: 'NavListLinks',
        title: 'With links',
        description: 'asChild hands each item to a next/link Link. Active comes from the pathname.',
        layout: 'start',
        minHeight: 260,
      },
    ],
    api: [
      {
        name: 'NavList',
        extends: 'nav',
        props: [
          {
            name: 'collapsed',
            type: 'boolean',
            default: 'false',
            description: 'Icon-only 44px rail. Group titles become hairlines.',
          },
          {
            name: 'aria-label',
            type: 'string',
            default: "'App'",
            description: 'Name of the navigation landmark.',
          },
        ],
      },
      {
        name: 'NavGroup',
        extends: 'div',
        props: [
          {
            name: 'title',
            type: 'ReactNode',
            description: 'Section kicker, e.g. Studio. Names the group for screen readers.',
          },
        ],
      },
      {
        name: 'NavItem',
        extends: 'button',
        props: [
          {
            name: 'icon',
            type: 'ReactNode',
            description: 'Leading icon, 18px. All that shows in the collapsed rail.',
          },
          {
            name: 'active',
            type: 'boolean',
            default: 'false',
            description: 'The page is open. Sets aria-current="page".',
          },
          { name: 'count', type: 'number', description: 'Trailing count pill.' },
          { name: 'badge', type: 'ReactNode', description: 'Trailing badge, e.g. <Badge>.' },
          {
            name: 'label',
            type: 'string',
            description: 'Hover title in the collapsed rail when the label isn’t plain text.',
          },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description: 'Merge onto a next/link Link, which holds the label.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Real destinations only. No “coming soon” rows: add an item when the page exists.',
          'Group by what people do (Studio, Create, Admin), not by how the app is built.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Show the full list from lg up. Below that, move the same groups into a Sheet or use a Tab bar for the four main destinations.',
        ],
      },
    ],
  },
  {
    slug: 'section-rail',
    name: 'Section rail',
    category: 'Navigation',
    description:
      'Where you are on a long page: a dark capsule on the window edge with one dot per section. The current dot stretches into a pink pill; hover or focus shows the section name, and a click glides there.',
    file: 'section-rail',
    exports: ['SectionRail'],
    client: true,
    examples: [
      {
        name: 'SectionRailScroller',
        title: 'On a long page',
        description:
          'Scroll the frame. Here the rail is static and scrollContainer points at the frame; on a real page it is fixed to the window.',
        layout: 'stretch',
        minHeight: 440,
      },
      {
        name: 'SectionRailHero',
        title: 'Out of the way on the hero',
        description:
          'hideOnFirst keeps it hidden while the first section is current, the way the homepage does. This one sits on the left.',
        layout: 'stretch',
        minHeight: 440,
      },
    ],
    api: [
      {
        name: 'SectionRail',
        extends: 'nav',
        props: [
          {
            name: 'sections',
            type: '{ id: string; label: string }[]',
            required: true,
            description: 'Element ids to track, in page order.',
          },
          {
            name: 'position',
            type: "'fixed' | 'static'",
            default: "'fixed'",
            description: 'fixed pins it to the middle of the window edge. static lets you place it.',
          },
          {
            name: 'side',
            type: "'left' | 'right'",
            default: "'right'",
            description: 'Window edge; labels open toward the page.',
          },
          {
            name: 'hideBelow',
            type: "'lg' | 'md' | 'none'",
            default: "'lg'",
            description: 'Hidden under this breakpoint.',
          },
          {
            name: 'hideOnFirst',
            type: 'boolean',
            default: 'false',
            description: 'Stay hidden while the first section is current.',
          },
          {
            name: 'scrollContainer',
            type: 'RefObject<HTMLElement | null>',
            description: 'The scrolling element, when it isn’t the page.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves through the dots; focus shows the section name' },
      { keys: ['Enter', 'Space'], action: 'Scrolls to the section' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'For marketing pages and long docs with five or more sections. Give each section a scroll-margin-top so it lands under a sticky header.',
          'The capsule stays dark on every ground: sections of any color pass behind it.',
        ],
      },
      {
        title: 'Motion',
        items: ['With Lenis on the page the jump uses Lenis. With reduced motion it jumps without the glide.'],
      },
    ],
  },
  {
    slug: 'tab-bar',
    name: 'Tab bar',
    category: 'Navigation',
    description:
      'Phone navigation along the bottom edge: four or five destinations and one raised create button. The active icon pops into a primary-color pill, and the bar pads itself above the home indicator.',
    file: 'tab-bar',
    exports: ['TabBar', 'TabBarItem', 'TabBarAction'],
    primitive: '@radix-ui/react-slot',
    examples: [
      {
        name: 'TabBarPhone',
        title: 'In the app',
        description: 'Four destinations around a raised Create button. Tap around.',
        minHeight: 680,
      },
      {
        name: 'TabBarBadges',
        title: 'With badges',
        description: 'A count on the icon for new things in that place. Keep counts for what people act on.',
        layout: 'stretch',
        minHeight: 200,
      },
    ],
    api: [
      {
        name: 'TabBar',
        extends: 'nav',
        props: [
          {
            name: 'position',
            type: "'fixed' | 'static'",
            default: "'fixed'",
            description: 'fixed pins it to the bottom of the window and hides it from lg up.',
          },
          {
            name: 'aria-label',
            type: 'string',
            default: "'App'",
            description: 'Name of the navigation landmark.',
          },
        ],
      },
      {
        name: 'TabBarItem',
        extends: 'button',
        props: [
          { name: 'icon', type: 'ReactNode', required: true, description: 'Destination icon, 22px.' },
          { name: 'label', type: 'ReactNode', required: true, description: 'One short word.' },
          {
            name: 'active',
            type: 'boolean',
            default: 'false',
            description: 'Sets aria-current="page" and the pill.',
          },
          { name: 'badge', type: 'number', description: 'Count on the icon. Shows 99+ past 99.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge onto a next/link Link.' },
        ],
      },
      {
        name: 'TabBarAction',
        extends: 'button',
        props: [
          { name: 'icon', type: 'ReactNode', required: true, description: 'Usually a plus.' },
          { name: 'label', type: 'string', required: true, description: 'Shown under the button.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge onto a next/link Link.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Four destinations, or four plus the create action. Anything else goes in a menu.',
          'Labels are single words. If a label needs two, the destination needs a better name.',
          'Pages under a fixed tab bar need bottom padding of 68px plus env(safe-area-inset-bottom).',
        ],
      },
      {
        title: 'Responsive',
        items: ['It hides from lg up, where the Nav list sidebar takes over the same destinations.'],
      },
    ],
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'Feedback',
    description:
      'An inline message about the thing it sits next to: credits running low, a render that failed, a model that just arrived. promo is the studio upsell strip. For news from somewhere else, send a toast.',
    file: 'alert',
    exports: [
      'Alert',
      'AlertIcon',
      'AlertContent',
      'AlertTitle',
      'AlertDescription',
      'AlertActions',
      'alertVariants',
    ],
    client: true,
    examples: [
      {
        name: 'AlertVariants',
        title: 'Variants',
        description: 'Color tints the fill and the icon; the text stays the ground’s own.',
        layout: 'stretch',
        minHeight: 460,
      },
      {
        name: 'AlertLowCredits',
        title: 'With actions',
        description: 'Put the fix in the alert. Actions inside AlertContent stack under the text.',
        layout: 'stretch',
        minHeight: 240,
      },
      {
        name: 'AlertPromo',
        title: 'Promo strip',
        description: 'One sentence and one black pill. It keeps its blush paper on every ground.',
        layout: 'stretch',
        minHeight: 200,
      },
      {
        name: 'AlertDismissible',
        title: 'Dismissible',
        description: 'The close button fades it out, then calls onDismiss so you can remember the choice.',
        layout: 'stretch',
        minHeight: 220,
      },
    ],
    api: [
      {
        name: 'Alert',
        extends: 'div',
        props: [
          {
            name: 'variant',
            type: "'info' | 'success' | 'warn' | 'danger' | 'promo'",
            default: "'info'",
            description: 'What kind of news it is.',
          },
          {
            name: 'urgent',
            type: 'boolean',
            default: 'true for danger',
            description: 'role="alert", announced as soon as it appears. Otherwise role="status".',
          },
          { name: 'dismissible', type: 'boolean', default: 'false', description: 'Adds a close button.' },
          { name: 'onDismiss', type: '() => void', description: 'Called after the fade-out.' },
        ],
      },
      {
        name: 'AlertIcon',
        extends: 'span',
        description: 'Round icon disc. Picks an icon for the variant unless you pass one.',
        props: [],
      },
      {
        name: 'AlertContent',
        extends: 'div',
        description: 'Holds the title, description and stacked actions.',
        props: [],
      },
      { name: 'AlertTitle', extends: 'p', props: [] },
      { name: 'AlertDescription', extends: 'p', props: [] },
      {
        name: 'AlertActions',
        extends: 'div',
        description: 'Inside AlertContent: under the text. As a direct child of Alert: at the end of the row.',
        props: [],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Title says what happened, description says what it means and what to do: “Render failed. Your 90 credits are back.”',
          'Only danger interrupts. Warn is for things that will still work, just not the way people expect.',
          'One promo strip per screen, and never on a screen where the user is fixing a problem.',
        ],
      },
      {
        title: 'Accessibility',
        items: ['Icons are decorative; the words carry the meaning. Color is never the only signal.'],
      },
    ],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Feedback',
    description:
      'The shape of content on its way, with a sheen passing over it. Use it where you know what is coming: a grid of photos, a list of chats. For a wait with no shape, use a Spinner.',
    file: 'skeleton',
    exports: ['Skeleton', 'SkeletonText', 'SkeletonAvatar', 'SkeletonTile', 'skeletonVariants'],
    examples: [
      {
        name: 'SkeletonGrid',
        title: 'Generation grid',
        description: 'Tiles in the aspect of the photos that will land in them.',
        layout: 'stretch',
        minHeight: 420,
      },
      {
        name: 'SkeletonSwap',
        title: 'Same shape, then content',
        description: 'Toggle it: nothing moves when the photos arrive, because the skeleton had their shape.',
        layout: 'stretch',
        minHeight: 420,
      },
      { name: 'SkeletonList', title: 'List rows', layout: 'stretch', minHeight: 280 },
      {
        name: 'SkeletonCalm',
        title: 'Calm',
        description: 'A slower, paler sheen for large quiet areas.',
        minHeight: 300,
      },
    ],
    api: [
      {
        name: 'Skeleton',
        extends: 'span',
        props: [
          {
            name: 'radius',
            type: "'sm' | 'md' | 'lg' | 'xl' | 'full'",
            default: "'md'",
            description: 'Corner radius: 8, 12, 16, 22px or round.',
          },
          { name: 'calm', type: 'boolean', default: 'false', description: 'Slower, paler sheen.' },
        ],
      },
      {
        name: 'SkeletonText',
        extends: 'span',
        props: [
          { name: 'lines', type: 'number', default: '3', description: 'Line count. The last line is shorter.' },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Caption, body or title lines.',
          },
          { name: 'calm', type: 'boolean', description: 'Slower, paler sheen.' },
        ],
      },
      {
        name: 'SkeletonAvatar',
        extends: 'span',
        props: [
          { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: '32, 40, 56 or 80px.' },
          {
            name: 'shape',
            type: "'circle' | 'squircle'",
            default: "'circle'",
            description: 'Match the avatar it stands in for.',
          },
        ],
      },
      {
        name: 'SkeletonTile',
        extends: 'span',
        props: [
          {
            name: 'aspect',
            type: 'string',
            default: "'4 / 5'",
            description: 'CSS aspect ratio of the photo or video to come.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Accessibility',
        items: [
          'Skeletons are hidden from screen readers. Put aria-busy="true" on the region and a visually hidden “Loading photos…” inside it.',
          'Remove aria-busy when the content lands, so the new content is read.',
        ],
      },
      {
        title: 'Motion',
        items: ['With reduced motion the sheen stops and sits still at half strength.'],
      },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Feedback',
    description:
      'How far along a task is. The bar counts when you can (4 of 6 photos) and slides a segment when you can’t. Stripes say work is happening right now. ProgressRing is the round version with the number in the middle.',
    file: 'progress',
    exports: ['Progress', 'ProgressRing'],
    primitive: '@radix-ui/react-progress',
    client: true,
    examples: [
      {
        name: 'ProgressRender',
        title: 'A render in progress',
        description: 'Label, a count in words, stripes while it runs.',
        layout: 'stretch',
        minHeight: 220,
      },
      { name: 'ProgressVariants', title: 'Sizes and states', layout: 'stretch', minHeight: 340 },
      {
        name: 'ProgressCredits',
        title: 'Usage meter',
        description: 'showValue takes a function when a percentage isn’t the useful number.',
        layout: 'stretch',
        minHeight: 200,
      },
      {
        name: 'ProgressRings',
        title: 'Ring',
        description:
          'Sizes from 40 to 136px. Leave value out to spin; pass children to say something other than a percentage.',
        minHeight: 260,
      },
    ],
    api: [
      {
        name: 'Progress',
        extends: 'Radix Progress.Root',
        props: [
          { name: 'value', type: 'number | null', description: '0 to max. Leave out for an indeterminate bar.' },
          { name: 'max', type: 'number', default: '100', description: 'The finished value.' },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Track height 6, 10 or 16px.',
          },
          { name: 'label', type: 'ReactNode', description: 'Text above the bar. Also names the progressbar.' },
          {
            name: 'showValue',
            type: 'boolean | (value, max) => ReactNode',
            default: 'false',
            description: 'Value above the bar on the right. true shows a percentage.',
          },
          {
            name: 'striped',
            type: 'boolean',
            default: 'false',
            description: 'Moving stripes on the filled part.',
          },
          {
            name: 'getValueLabel',
            type: '(value, max) => string',
            description: 'What screen readers hear. Defaults to a percentage.',
          },
        ],
      },
      {
        name: 'ProgressRing',
        extends: 'div',
        props: [
          { name: 'aria-label', type: 'string', required: true, description: 'What is progressing.' },
          { name: 'value', type: 'number | null', description: '0 to max. Leave out to spin.' },
          { name: 'max', type: 'number', default: '100', description: 'The finished value.' },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg' | 'xl'",
            default: "'md'",
            description: '40, 64, 96 or 136px.',
          },
          {
            name: 'children',
            type: 'ReactNode',
            description: 'The middle. Defaults to the percentage; null leaves it empty.',
          },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Count in the unit people care about: photos, seconds, credits. Percentages are the fallback.',
          'Stripes mean “working right now”. Turn them off when the task is paused or waiting in a queue.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'The bar eases to each new value without overshooting, because progress never goes backwards. With reduced motion stripes stop and the indeterminate segment slows down.',
        ],
      },
    ],
  },
];
