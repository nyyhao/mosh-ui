import type { ComponentDoc } from './types';
export const OVERLAYS_DOCS: ComponentDoc[] = [
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    description:
      'A modal for one focused task: buy credits, rename, review a list. A centered card from 640px up; on phones the same content is a bottom sheet you can drag away.',
    file: 'dialog',
    exports: [
      'Dialog',
      'DialogTrigger',
      'DialogContent',
      'DialogHeader',
      'DialogTitle',
      'DialogDescription',
      'DialogBody',
      'DialogFooter',
      'DialogClose',
    ],
    primitive: '@radix-ui/react-dialog',
    client: true,
    examples: [
      {
        name: 'DialogBuyCredits',
        title: 'Buy credits',
        description:
          'Kicker, title, a choice in the body and the price on the confirm button. Narrow the window below 640px to get the bottom sheet.',
      },
      {
        name: 'DialogSizes',
        title: 'Sizes',
        description: 'sm for one field, md for most tasks, lg for grids and comparisons.',
      },
      {
        name: 'DialogScrolling',
        title: 'Long content',
        description: 'DialogBody scrolls; the header and footer stay in view.',
      },
      {
        name: 'DialogOnPaper',
        title: 'On paper',
        description:
          'Portals leave the page ground behind, so the dialog sets its own. ground="paper" for a light dialog.',
        ground: 'paper',
      },
    ],
    api: [
      {
        name: 'Dialog',
        extends: 'Radix Dialog.Root',
        props: [
          { name: 'open', type: 'boolean', description: 'Controlled open state.' },
          {
            name: 'defaultOpen',
            type: 'boolean',
            default: 'false',
            description: 'Initial state when uncontrolled.',
          },
          {
            name: 'onOpenChange',
            type: '(open: boolean) => void',
            description: 'Called on open, close, Escape, outside click and drag-to-dismiss.',
          },
        ],
      },
      {
        name: 'DialogContent',
        extends: 'Radix Dialog.Content',
        props: [
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Max width from 640px up: 420, 560 or 760px. Phones always get the full-width sheet.',
          },
          {
            name: 'ground',
            type: 'Ground',
            default: "'ink'",
            description: 'The dialog’s paint. Everything inside reads its colors from it.',
          },
          {
            name: 'showClose',
            type: 'boolean',
            default: 'true',
            description: 'Round close button in the top-right corner.',
          },
          {
            name: 'draggable',
            type: 'boolean',
            default: 'true',
            description: 'On phones, drag the handle or header down to dismiss.',
          },
        ],
      },
      {
        name: 'DialogHeader',
        extends: 'div',
        props: [{ name: 'kicker', type: 'ReactNode', description: 'Small caps label above the title.' }],
      },
      {
        name: 'DialogTitle',
        extends: 'Radix Dialog.Title',
        description:
          'Display caps, 28 to 32px. Required for screen readers; hide it with sr-only if the design has no visible title.',
        props: [],
      },
      { name: 'DialogDescription', extends: 'Radix Dialog.Description', props: [] },
      {
        name: 'DialogBody',
        extends: 'div',
        description: 'Scrolls when the content is taller than the screen.',
        props: [],
      },
      {
        name: 'DialogFooter',
        extends: 'div',
        description:
          'Buttons right-aligned on desktop, stacked full width on phones. Put the primary action last.',
        props: [],
      },
      {
        name: 'DialogTrigger · DialogClose',
        extends: 'Radix Dialog.Trigger / Close',
        description: 'Use asChild to hand the behavior to a Button.',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves focus between controls inside the dialog; focus never leaves it' },
      { keys: ['Shift', 'Tab'], action: 'Moves focus backwards' },
      { keys: ['Esc'], action: 'Closes the dialog and returns focus to the trigger' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'One task per dialog. If it needs steps, tabs or a sidebar, it wants a page.',
          'Name the confirm button after the result: “Buy 10,000 credits”, not “Continue”.',
          'Anything destructive goes through Alert dialog instead.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Below 640px the content slides up as a sheet with a grab handle and a 28px top radius.',
          'The sheet follows the finger when dragged down, closes past 30% of its height or on a quick flick, and springs back otherwise.',
          'The footer respects the home-indicator safe area.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Desktop: rises 14px and scales up from 96% on the spring-pop curve; closes in 160ms.',
          'Phones: slides up on ease-out and slides down from wherever a drag let go.',
          'Reduced motion: a fade in both directions, and a drag snaps back without the spring.',
        ],
      },
    ],
  },
  {
    slug: 'alert-dialog',
    name: 'Alert dialog',
    category: 'Overlays',
    description:
      'Asks before something that can’t be undone. It can’t be dismissed by clicking outside, opens with focus on Cancel, and can require a typed word for the heaviest actions.',
    file: 'alert-dialog',
    exports: [
      'AlertDialog',
      'AlertDialogTrigger',
      'AlertDialogContent',
      'AlertDialogTitle',
      'AlertDialogDescription',
      'AlertDialogConfirmPhrase',
      'AlertDialogFooter',
      'AlertDialogCancel',
      'AlertDialogAction',
    ],
    primitive: '@radix-ui/react-dialog',
    client: true,
    examples: [
      {
        name: 'AlertDialogDeletePhotos',
        title: 'Delete with a request',
        description:
          'onConfirm returns a promise: the button spins, the dialog closes when it resolves and stays open if it throws.',
      },
      {
        name: 'AlertDialogTypeToConfirm',
        title: 'Type to confirm',
        description: 'confirmPhrase keeps the confirm button locked until the word is typed.',
      },
      {
        name: 'AlertDialogNeutral',
        title: 'Neutral',
        description: 'tone="neutral" for a confirmation that loses work but destroys nothing.',
      },
    ],
    api: [
      {
        name: 'AlertDialog',
        extends: 'Radix Dialog.Root',
        props: [
          {
            name: 'tone',
            type: "'danger' | 'neutral'",
            default: "'danger'",
            description: 'Paints the icon disc and the confirm button.',
          },
          {
            name: 'confirmPhrase',
            type: 'string',
            description:
              'A word the user must type before confirm unlocks. Render AlertDialogConfirmPhrase where the field goes.',
          },
          {
            name: 'open · defaultOpen · onOpenChange',
            type: 'boolean · boolean · (open) => void',
            description: 'Same as Dialog.',
          },
        ],
      },
      {
        name: 'AlertDialogContent',
        extends: 'Radix Dialog.Content',
        props: [
          {
            name: 'icon',
            type: 'ReactNode | null',
            description: 'Replaces the tone icon. null removes the disc.',
          },
          { name: 'ground', type: 'Ground', default: "'ink'", description: 'The dialog’s paint.' },
        ],
      },
      {
        name: 'AlertDialogAction',
        extends: 'Button',
        props: [
          {
            name: 'onConfirm',
            type: '() => unknown',
            description:
              'Runs the action. A returned promise shows a spinner; resolve closes the dialog, reject keeps it open.',
          },
          {
            name: 'variant',
            type: 'Button variant',
            default: 'danger for tone danger, else primary',
            description: 'Override the button style.',
          },
        ],
      },
      {
        name: 'AlertDialogCancel',
        extends: 'Button',
        description: 'Closes the dialog. Focused when it opens. Defaults to a soft button labeled Cancel.',
        props: [],
      },
      {
        name: 'AlertDialogConfirmPhrase',
        description: 'The typed-confirmation field for confirmPhrase. Renders nothing without it.',
        props: [],
      },
      {
        name: 'AlertDialogTitle · AlertDialogDescription · AlertDialogFooter',
        extends: 'Radix Title / Description, div',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves between Cancel, the phrase field and Confirm' },
      {
        keys: ['Enter'],
        action: 'Activates the focused button. Focus starts on Cancel, so Enter alone never destroys anything',
      },
      { keys: ['Esc'], action: 'Cancels and closes' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Title as a question with the count: “Delete 12 photos?”.',
          'Say what is lost and whether it comes back, in one or two sentences.',
          'Label both buttons with verbs: “Keep them” and “Delete 12 photos”, never “No” and “Yes”.',
          'Save the typed phrase for account-level deletes; on everyday actions it becomes a chore.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'role="alertdialog" with the title and description wired to aria-labelledby and aria-describedby.',
          'Outside clicks are ignored, so a stray tap can’t dismiss a decision.',
        ],
      },
    ],
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    category: 'Overlays',
    description:
      'A panel that slides in from an edge: filters and settings from the right, navigation from the left, details from the bottom. Bottom sheets drag down to dismiss.',
    file: 'sheet',
    exports: [
      'Sheet',
      'SheetTrigger',
      'SheetContent',
      'SheetHeader',
      'SheetTitle',
      'SheetDescription',
      'SheetBody',
      'SheetFooter',
      'SheetClose',
    ],
    primitive: '@radix-ui/react-dialog',
    client: true,
    examples: [
      {
        name: 'SheetFilters',
        title: 'Filters',
        description: 'A right sheet with a scrolling body and a pinned footer.',
      },
      { name: 'SheetSides', title: 'Sides' },
      {
        name: 'SheetPhotoDetails',
        title: 'Bottom sheet',
        description: 'Drag the handle or the header down to close it.',
      },
      { name: 'SheetMobileNav', title: 'Navigation', description: 'The app sections on phones, from the left.' },
    ],
    api: [
      {
        name: 'SheetContent',
        extends: 'Radix Dialog.Content',
        props: [
          {
            name: 'side',
            type: "'right' | 'left' | 'top' | 'bottom' | 'auto'",
            default: "'right'",
            description:
              'The edge it slides from. auto: from the right on wide screens, a draggable bottom sheet below 640px.',
          },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg' | 'full'",
            default: "'md'",
            description:
              'Side sheets: 360, 420 or 580px wide. Top and bottom: 480, 680 or 960px from 640px up. full fills the screen.',
          },
          { name: 'ground', type: 'Ground', default: "'ink'", description: 'The sheet’s paint.' },
          {
            name: 'showClose',
            type: 'boolean',
            default: 'true',
            description: 'Round close button in the top-right corner.',
          },
          {
            name: 'draggable',
            type: 'boolean',
            default: 'true',
            description: 'Bottom sheets only: drag down to dismiss.',
          },
        ],
      },
      {
        name: 'SheetHeader',
        extends: 'div',
        props: [{ name: 'kicker', type: 'ReactNode', description: 'Small caps label above the title.' }],
      },
      { name: 'SheetBody', extends: 'div', description: 'The scrolling middle.', props: [] },
      {
        name: 'SheetFooter',
        extends: 'div',
        description: 'Pinned to the bottom with a hairline. Buttons share the width.',
        props: [],
      },
      {
        name: 'Sheet · SheetTrigger · SheetClose · SheetTitle · SheetDescription',
        extends: 'Radix Dialog parts',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves focus inside the sheet' },
      { keys: ['Esc'], action: 'Closes the sheet and returns focus to the trigger' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Filters apply on the footer button, not live: moving the grid behind a sheet makes people lose their place.',
          'Keep side sheets to one column. A form with sections belongs on a page.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Side sheets leave a 40px strip of the page visible on phones, so it’s clear the page is still there.',
          'Top and bottom sheets pad for the notch and the home indicator.',
        ],
      },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays',
    description:
      'A small panel anchored to its trigger for a quick pick, a short form or an explanation. Non-modal: the page stays usable, and outside clicks or Escape close it.',
    file: 'popover',
    exports: ['Popover', 'PopoverTrigger', 'PopoverContent', 'PopoverClose', 'PopoverAnchor'],
    primitive: '@radix-ui/react-popover',
    client: true,
    examples: [
      {
        name: 'PopoverModelPicker',
        title: 'Picker',
        description: 'A composer field that opens its options. Picking one closes the popover.',
        minHeight: 320,
      },
      {
        name: 'PopoverExplainer',
        title: 'Explainer with an arrow',
        description: 'ground="ink" and an arrow toward the trigger.',
        ground: 'paper',
      },
      { name: 'PopoverRename', title: 'Inline form' },
    ],
    api: [
      {
        name: 'PopoverContent',
        extends: 'Radix Popover.Content',
        props: [
          {
            name: 'ground',
            type: 'Ground',
            default: "'paper'",
            description: 'paper reads as a card lifted off a dark page; ink for light pages.',
          },
          {
            name: 'arrow',
            type: 'boolean',
            default: 'false',
            description:
              'A pointer toward the trigger, in the popover’s paint. Without it, a tall panel caps at the space available and scrolls inside.',
          },
          {
            name: 'align',
            type: "'start' | 'center' | 'end'",
            default: "'center'",
            description: 'Alignment against the trigger.',
          },
          {
            name: 'side',
            type: "'top' | 'right' | 'bottom' | 'left'",
            default: "'bottom'",
            description: 'Preferred side. It flips when there is no room.',
          },
          { name: 'sideOffset', type: 'number', default: '10', description: 'Gap to the trigger in px.' },
        ],
      },
      {
        name: 'Popover · PopoverTrigger · PopoverClose · PopoverAnchor',
        extends: 'Radix Popover parts',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Space', 'Enter'], action: 'On the trigger: opens the popover and moves focus into it' },
      { keys: ['Tab'], action: 'Moves through the popover’s controls' },
      { keys: ['Esc'], action: 'Closes it and returns focus to the trigger' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Use a popover for content that needs interaction. For a label, use Tooltip; for a list of actions, Dropdown menu.',
          'Keep it under about 320px wide. Bigger content wants a Sheet or a Dialog.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'Pops from the trigger (scale 92% to 100% on ease-pop) with a 6px nudge away from it. Reduced motion: a fade.',
        ],
      },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    description:
      'A short label for something that has none on screen, usually an icon button. It opens on hover and keyboard focus, never on tap, so it can’t carry anything essential.',
    file: 'tooltip',
    exports: ['Tip', 'Tooltip', 'TooltipTrigger', 'TooltipContent', 'TooltipProvider'],
    primitive: '@radix-ui/react-tooltip',
    client: true,
    examples: [
      {
        name: 'TooltipToolbar',
        title: 'Icon toolbar',
        description:
          'Tip is the shorthand. A shared TooltipProvider makes the next tooltip open at once while you move along the row.',
      },
      { name: 'TooltipSides', title: 'Sides' },
      { name: 'TooltipWithShortcut', title: 'With a shortcut', description: 'Keys go after the label as Kbd.' },
    ],
    api: [
      {
        name: 'Tip',
        props: [
          { name: 'label', type: 'ReactNode', required: true, description: 'The tooltip text.' },
          { name: 'shortcut', type: 'string[]', description: "Keys after the label, e.g. ['⌘', '↵']." },
          {
            name: 'side · align',
            type: "'top' | 'right' | 'bottom' | 'left' · 'start' | 'center' | 'end'",
            default: "'top' · 'center'",
            description: 'Placement.',
          },
          { name: 'ground', type: 'Ground', default: "'ink'", description: 'Tooltip paint.' },
          {
            name: 'children',
            type: 'ReactElement',
            required: true,
            description: 'One focusable element that accepts a ref, like IconButton or Button.',
          },
        ],
      },
      {
        name: 'TooltipContent',
        extends: 'Radix Tooltip.Content',
        props: [
          { name: 'ground', type: 'Ground', default: "'ink'", description: 'Tooltip paint.' },
          { name: 'shortcut', type: 'string[]', description: 'Keys shown after the label.' },
          { name: 'sideOffset', type: 'number', default: '8', description: 'Gap to the trigger in px.' },
        ],
      },
      {
        name: 'TooltipProvider',
        extends: 'Radix Tooltip.Provider',
        props: [
          {
            name: 'delayDuration',
            type: 'number',
            default: '250',
            description: 'Hover time before the first tooltip opens, in ms.',
          },
          {
            name: 'skipDelayDuration',
            type: 'number',
            default: '400',
            description: 'After one closes, the next opens instantly within this window.',
          },
        ],
      },
      {
        name: 'Tooltip · TooltipTrigger',
        extends: 'Radix Tooltip.Root / Trigger',
        description: 'Tooltip brings its own provider when none is above it.',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Focusing the trigger opens the tooltip' },
      { keys: ['Esc'], action: 'Closes the tooltip without moving focus' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Two to five words. If it needs a sentence, the control needs a visible label.',
          'Never put links or buttons in a tooltip; use a Popover.',
          'The icon button’s aria-label and the tooltip text should say the same thing.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Touch screens don’t show tooltips, so every icon-only control needs its meaning from the icon and context too.',
        ],
      },
    ],
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown menu',
    category: 'Overlays',
    description:
      'Actions and options behind one button: photo actions, view settings, the account menu. Paper menu on dark pages, with on/off pills, radio dots, submenus and red destructive rows.',
    file: 'dropdown-menu',
    exports: [
      'DropdownMenu',
      'DropdownMenuTrigger',
      'DropdownMenuContent',
      'DropdownMenuItem',
      'DropdownMenuCheckboxItem',
      'DropdownMenuRadioGroup',
      'DropdownMenuRadioItem',
      'DropdownMenuLabel',
      'DropdownMenuSeparator',
      'DropdownMenuGroup',
      'DropdownMenuSub',
      'DropdownMenuSubTrigger',
      'DropdownMenuSubContent',
      'DropdownMenuShortcut',
    ],
    primitive: '@radix-ui/react-dropdown-menu',
    client: true,
    examples: [
      {
        name: 'DropdownPhotoActions',
        title: 'Photo actions',
        description:
          'An overlay icon button on the tile. Descriptions under the less obvious actions; the destructive one last, in red.',
        minHeight: 380,
      },
      {
        name: 'DropdownViewOptions',
        title: 'Settings and sort',
        description: 'Checkbox items keep the menu open so several can be flipped in a row.',
        minHeight: 320,
      },
      {
        name: 'DropdownAccount',
        title: 'Account menu',
        description: 'A header block, a submenu and a toggle.',
        minHeight: 380,
      },
    ],
    api: [
      {
        name: 'DropdownMenuContent',
        extends: 'Radix DropdownMenu.Content',
        props: [
          {
            name: 'ground',
            type: 'Ground',
            default: "'paper'",
            description: 'Menu paint. Highlighted rows use the ground’s accent-soft.',
          },
          {
            name: 'align',
            type: "'start' | 'center' | 'end'",
            default: "'center'",
            description: 'Alignment against the trigger.',
          },
          { name: 'sideOffset', type: 'number', default: '8', description: 'Gap to the trigger in px.' },
        ],
      },
      {
        name: 'DropdownMenuItem',
        extends: 'Radix DropdownMenu.Item',
        props: [
          { name: 'icon', type: 'ReactNode', description: 'Leading icon, sized to 16px.' },
          { name: 'description', type: 'ReactNode', description: 'A second, quieter line.' },
          { name: 'shortcut', type: 'string[]', description: 'Keys at the end of the row.' },
          {
            name: 'variant',
            type: "'default' | 'danger'",
            default: "'default'",
            description: 'danger for actions that destroy something.',
          },
          {
            name: 'inset',
            type: 'boolean',
            default: 'false',
            description: 'Indent to line up with rows that have icons.',
          },
          {
            name: 'onSelect',
            type: '(event: Event) => void',
            description: 'Runs the action. Call event.preventDefault() to keep the menu open.',
          },
          {
            name: 'asChild',
            type: 'boolean',
            default: 'false',
            description:
              'Render as your one child, e.g. a next/link or an <a download>. The icon, label and shortcut move inside it.',
          },
        ],
      },
      {
        name: 'DropdownMenuCheckboxItem',
        extends: 'Radix DropdownMenu.CheckboxItem',
        props: [
          { name: 'checked', type: 'boolean', description: 'Shows the pink on pill when true.' },
          {
            name: 'onCheckedChange',
            type: '(checked: boolean) => void',
            description: 'Called on toggle. The menu stays open.',
          },
          { name: 'icon · description', type: 'ReactNode', description: 'Same as Item.' },
        ],
      },
      {
        name: 'DropdownMenuRadioGroup · DropdownMenuRadioItem',
        extends: 'Radix RadioGroup / RadioItem',
        description: 'value and onValueChange on the group; a dot marks the chosen row.',
        props: [],
      },
      {
        name: 'DropdownMenuSub · DropdownMenuSubTrigger · DropdownMenuSubContent',
        extends: 'Radix Sub parts',
        description: 'SubTrigger takes icon; SubContent takes ground.',
        props: [],
      },
      {
        name: 'DropdownMenuLabel · DropdownMenuSeparator · DropdownMenuGroup · DropdownMenuShortcut',
        extends: 'Radix parts, span',
        description: 'Shortcut takes keys: string[].',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['Space', 'Enter'], action: 'On the trigger: opens the menu and focuses the first row' },
      { keys: ['↓', '↑'], action: 'Moves between rows' },
      { keys: ['Home', 'End'], action: 'First or last row' },
      { keys: ['→'], action: 'Opens a submenu' },
      { keys: ['←'], action: 'Closes a submenu' },
      { keys: ['A–Z'], action: 'Jumps to the row starting with that letter' },
      { keys: ['Esc'], action: 'Closes the menu and returns focus to the trigger' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Order by frequency, then put destructive actions last, below a separator.',
          'Up to about seven rows per group. Past that, split with labels or move it to a Sheet.',
          'A setting that people change often deserves a visible control, not a menu row.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Rows grow from 40px to 48px on touch screens.',
          'The menu caps its height to the space available and scrolls inside.',
        ],
      },
    ],
  },
  {
    slug: 'command-menu',
    name: 'Command menu',
    category: 'Overlays',
    description:
      'Search across actions, shoots and pages from the keyboard. CommandMenu is the ⌘K palette; Command is the same search-and-list as an inline picker.',
    file: 'command-menu',
    exports: [
      'CommandMenu',
      'Command',
      'CommandGroup',
      'CommandItem',
      'CommandEmpty',
      'CommandLoading',
      'CommandSeparator',
      'useCommandShortcut',
    ],
    primitive: '@radix-ui/react-dialog',
    client: true,
    status: 'new',
    examples: [
      {
        name: 'CommandMenuStudio',
        title: 'Studio palette',
        description:
          'Groups hide when a search leaves them empty; within a group, prefix matches float up. Keywords find “Buy credits” from “top up”.',
      },
      {
        name: 'CommandInline',
        title: 'Inline picker',
        description: 'Command without the dialog, with a loading state.',
        minHeight: 440,
      },
    ],
    api: [
      {
        name: 'CommandMenu',
        extends: 'Command',
        props: [
          {
            name: 'open · defaultOpen · onOpenChange',
            type: 'boolean · boolean · (open) => void',
            description: 'Dialog state.',
          },
          { name: 'ground', type: 'Ground', default: "'paper'", description: 'Palette paint.' },
          {
            name: 'label',
            type: 'string',
            default: "'Command menu'",
            description: 'Accessible name for the dialog, field and list.',
          },
        ],
      },
      {
        name: 'Command',
        extends: 'div',
        props: [
          {
            name: 'value · defaultValue · onValueChange',
            type: 'string · string · (value) => void',
            description: 'The search text.',
          },
          { name: 'placeholder', type: 'string', default: "'Search…'", description: 'Field placeholder.' },
          {
            name: 'shouldFilter',
            type: 'boolean',
            default: 'true',
            description: 'Turn off when results already arrive filtered, e.g. from a server search.',
          },
          {
            name: 'loading',
            type: 'boolean',
            default: 'false',
            description: 'Spinner in place of the search icon.',
          },
          { name: 'inputEnd', type: 'ReactNode', description: 'Content after the field.' },
        ],
      },
      {
        name: 'CommandItem',
        extends: 'div',
        props: [
          {
            name: 'onSelect',
            type: '() => void',
            description: 'Runs on click or Enter. Inside CommandMenu the palette closes afterwards.',
          },
          { name: 'value', type: 'string', description: 'Text to match. Defaults to string children.' },
          { name: 'keywords', type: 'string[]', description: 'Other words that should find it.' },
          {
            name: 'icon · hint · shortcut',
            type: 'ReactNode · ReactNode · string[]',
            description: 'Leading icon tile, secondary line, trailing keys.',
          },
          {
            name: 'disabled',
            type: 'boolean',
            default: 'false',
            description: 'Shown dimmed and skipped by the arrow keys.',
          },
          {
            name: 'keepOpen',
            type: 'boolean',
            default: 'false',
            description: 'Inside CommandMenu, stay open after running.',
          },
        ],
      },
      {
        name: 'CommandGroup',
        extends: 'div',
        props: [{ name: 'heading', type: 'ReactNode', description: 'Kicker above the group.' }],
      },
      {
        name: 'CommandEmpty · CommandLoading · CommandSeparator',
        extends: 'div',
        description: 'Empty shows only when a search matches nothing.',
        props: [],
      },
      {
        name: 'useCommandShortcut',
        description:
          'useCommandShortcut(onTrigger, { key, enabled }) listens for ⌘ or Ctrl plus the key (default k).',
        props: [],
      },
    ],
    keyboard: [
      { keys: ['⌘', 'K'], action: 'Opens and closes the palette (Ctrl+K on Windows and Linux)' },
      { keys: ['↓', '↑'], action: 'Moves the highlighted row' },
      { keys: ['Home', 'End'], action: 'First or last row' },
      { keys: ['Enter'], action: 'Runs the highlighted row' },
      { keys: ['Esc'], action: 'Closes the palette' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Label items as verbs or destinations people would type: “Make a video”, “Assets”.',
          'Add keywords for the words people use that aren’t in the label.',
          'Recent items first, then create, navigate and account groups.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The field is a combobox pointing at the listbox, with aria-activedescendant on the highlighted row, so focus stays in the field while arrows move.',
          'A polite live region announces the number of results as you type.',
        ],
      },
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback',
    description:
      'Short notices about something that happened in the background: a render finished, an upload failed. Call toast() from anywhere; one Toaster shows them as a stack you can hover to spread and swipe to dismiss.',
    file: 'toast',
    exports: ['Toaster', 'toast'],
    primitive: 'framer-motion',
    client: true,
    playground: 'ToastPlayground',
    examples: [
      {
        name: 'ToastGeneration',
        title: 'Render lifecycle',
        description:
          'A loading toast updated in place: rendering, then ready with a View action. Failures say what happened to the credits.',
      },
      {
        name: 'ToastTypes',
        title: 'Types',
        description: 'Fire a few in a row to see the stack. Hover it to spread it out and pause the timers.',
      },
      {
        name: 'ToastPromise',
        title: 'From a promise',
        description: 'toast.promise shows loading, then success or error from the settled promise.',
      },
    ],
    api: [
      {
        name: 'toast(title, options)',
        description:
          'Also toast.success, .error, .warning, .info and .loading with the same arguments. Each returns the toast id.',
        props: [
          { name: 'description', type: 'ReactNode', description: 'Second line.' },
          {
            name: 'action',
            type: '{ label: string; onClick: () => void }',
            description: 'One follow-up button. The toast closes after it runs.',
          },
          {
            name: 'duration',
            type: 'number',
            default: '5000 · errors 8000 · loading Infinity',
            description: 'Milliseconds on screen. Timers pause on hover, focus and a hidden tab.',
          },
          { name: 'id', type: 'string', description: 'Reuse to replace a toast in place.' },
          { name: 'icon', type: 'ReactNode', description: 'Replaces the type icon.' },
          { name: 'dismissible', type: 'boolean', default: 'true', description: 'Close button and swipe.' },
          { name: 'toasterId', type: 'string', description: 'Send to a specific <Toaster id>.' },
          {
            name: 'onDismiss',
            type: '(id: string) => void',
            description:
              'Called once when the toast leaves: timed out, closed, swiped, its action ran, or toast.dismiss(). Not called when replaced in place.',
          },
        ],
      },
      {
        name: 'toast.update · toast.dismiss · toast.promise',
        props: [
          {
            name: 'toast.update(id, patch)',
            type: 'patch: options & { type?, title? }',
            description: 'Changes a toast in place and restarts its timer.',
          },
          { name: 'toast.dismiss(id?)', type: 'string', description: 'Removes one toast, or all without an id.' },
          {
            name: 'toast.promise(promise, messages, options)',
            type: '{ loading, success, error }',
            description:
              'Each message is text, { title, description, action }, or a function of the result. Returns the promise.',
          },
        ],
      },
      {
        name: 'Toaster',
        props: [
          {
            name: 'position',
            type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
            default: "'bottom-right'",
            description: 'Stack position from 640px up.',
          },
          {
            name: 'mobilePosition',
            type: 'same as position',
            default: "'top-center'",
            description: 'Stack position on phones.',
          },
          {
            name: 'max',
            type: 'number',
            default: '3',
            description: 'Toasts visible at once. The rest wait, timers paused.',
          },
          { name: 'ground', type: 'Ground', default: "'paper'", description: 'Card paint.' },
          { name: 'id', type: 'string', description: 'Only show toasts sent with this toasterId.' },
          { name: 'gap', type: 'number', default: '10', description: 'Space between spread-out toasts in px.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['F8'], action: 'Moves focus to the notifications' },
      { keys: ['Tab'], action: 'Reaches each toast’s action and close buttons' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Mount one Toaster near the root of the app.',
          'A toast reports; it never asks. Anything that needs an answer is a dialog.',
          'Title in a few words, the detail in the description: “Render failed” / “The credits for this render are back in your balance.”',
          'Update a loading toast into its result instead of stacking a second one.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'New toasts are read out from a polite live region, errors from an assertive one.',
          'Timers pause while the stack is hovered or focused, so there is time to reach the action.',
        ],
      },
      {
        title: 'Motion',
        items: [
          'New toasts spring in from their edge; the ones behind shrink 5.5% per step and peek out 12px.',
          'Swipe a toast sideways on desktop, or toward the screen edge on phones, to dismiss it. A short drag springs back.',
          'Reduced motion: fades only, no swipe.',
        ],
      },
    ],
  },
];
