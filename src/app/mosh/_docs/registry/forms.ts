import type { ComponentDoc } from './types';
export const FORMS_DOCS: ComponentDoc[] = [
  {
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    description:
      'Label, control, hint and error as one unit. Every Mosh form control inside a Field picks up its id, description, required and invalid state, so nothing needs wiring by hand.',
    file: 'field',
    exports: ['Field', 'Label', 'FieldHint', 'FieldError', 'useFieldControl'],
    primitive: '@radix-ui/react-label',
    client: true,
    examples: [
      { name: 'FieldBasic', title: 'Label and hint', layout: 'stretch', minHeight: 200 },
      {
        name: 'FieldValidation',
        title: 'Validation',
        description:
          'Pass error and the control turns red, shakes once and gets aria-invalid. The hint steps aside for the message.',
        layout: 'stretch',
      },
      {
        name: 'FieldOptional',
        title: 'Optional and aside',
        description:
          'Mark the rare optional field instead of every required one. aside holds a count or a price on the label row.',
        layout: 'stretch',
      },
      {
        name: 'FieldHorizontal',
        title: 'Horizontal',
        description:
          'Label and hint on the left, control on the right. For switches, checkboxes and short selects in settings.',
        layout: 'stretch',
      },
      { name: 'FieldForm', title: 'A whole form', ground: 'paper', layout: 'stretch', minHeight: 420 },
    ],
    api: [
      {
        name: 'Field',
        extends: 'div',
        props: [
          {
            name: 'label',
            type: 'ReactNode',
            description: 'Text of the label. Renders a <label> pointing at the control.',
          },
          {
            name: 'hint',
            type: 'ReactNode',
            description: 'One line under the control. Hidden while an error shows.',
          },
          {
            name: 'error',
            type: 'ReactNode',
            description: 'Makes the control invalid, replaces the hint and is announced when it appears.',
          },
          {
            name: 'required',
            type: 'boolean',
            default: 'false',
            description: 'Pink asterisk on the label and required on the control.',
          },
          {
            name: 'optional',
            type: 'boolean',
            default: 'false',
            description: 'Quiet "Optional" tag after the label.',
          },
          {
            name: 'disabled',
            type: 'boolean',
            default: 'false',
            description: 'Disables the control inside and dims the label.',
          },
          { name: 'aside', type: 'ReactNode', description: 'Right side of the label row: a count, a price.' },
          {
            name: 'orientation',
            type: "'vertical' | 'horizontal'",
            default: "'vertical'",
            description: 'Label above, or label left and control right.',
          },
          { name: 'controlId', type: 'string', description: 'Id for the control. Generated when omitted.' },
        ],
      },
      {
        name: 'Label',
        extends: 'Radix Label.Root',
        props: [
          { name: 'required', type: 'boolean', description: 'Pink asterisk after the text.' },
          { name: 'optional', type: 'boolean', description: 'Quiet "Optional" tag after the text.' },
        ],
      },
      { name: 'FieldHint', extends: 'p', props: [] },
      {
        name: 'FieldError',
        extends: 'p',
        description:
          'Danger text with an alert icon. Field renders it for you; use it directly in custom layouts.',
        props: [],
      },
      {
        name: 'useFieldControl',
        description:
          'Hook for building your own control. Pass the props you received; get back invalid, disabled, required, controlProps (id, aria-describedby, aria-invalid) for single controls and groupProps (aria-labelledby, aria-describedby) for groups.',
        props: [],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Labels name the thing, not the action: “Instagram handle”, not “Enter your handle”.',
          'Errors say what to do next: “Use 3 to 30 lowercase letters”, not “Invalid input”.',
          'Validate when the person leaves a field or submits, not on every keystroke.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The label is a real <label for>; groups (radios, segments, chips) are labelled with aria-labelledby instead.',
          'Hint and error ids go into aria-describedby, and the error uses role="alert" so it is read when it appears.',
          'Required fields carry the required attribute; the asterisk is hidden from screen readers.',
        ],
      },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    description:
      'Single-line text in a soft filled field. Leading and trailing slots take an icon or a short unit, password fields get a show and hide button, and focus is a 2px ring in the ground’s color.',
    file: 'input',
    exports: ['Input'],
    client: true,
    playground: 'InputPlayground',
    examples: [
      {
        name: 'InputSizes',
        title: 'Sizes',
        description:
          'md (44px) for most forms. sm for dense toolbars, lg for the one field that matters on a screen.',
        layout: 'stretch',
        minHeight: 240,
      },
      {
        name: 'InputAffixes',
        title: 'Icons and units',
        description: 'Units like cr and px sit after the text so the number stays the first thing read.',
        layout: 'stretch',
      },
      {
        name: 'InputStates',
        title: 'States',
        description:
          'Disabled dims and blocks. Read-only keeps full contrast so the value can be selected and copied.',
        layout: 'stretch',
      },
      { name: 'InputPassword', title: 'Password', layout: 'stretch', minHeight: 200 },
    ],
    api: [
      {
        name: 'Input',
        extends: 'input',
        description:
          'className styles the field wrapper; inputClassName styles the <input>. ref points at the <input>.',
        props: [
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 36, 44 or 52px.' },
          {
            name: 'leading',
            type: 'ReactNode',
            description: 'Before the text: an icon or a short addon like "@".',
          },
          {
            name: 'trailing',
            type: 'ReactNode',
            description: 'After the text: a unit, an icon or a small button.',
          },
          {
            name: 'type',
            type: 'string',
            default: "'text'",
            description: '"password" adds the show and hide button.',
          },
          { name: 'aria-invalid', type: 'boolean', description: 'Danger ring. Set by a Field with an error.' },
          { name: 'inputClassName', type: 'string', description: 'Classes for the <input> element.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Set type and inputMode so phones show the right keyboard: email, url, numeric.',
          'Placeholders show an example value, never the label. The label stays visible above.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'On touch screens the text is 16px, so iOS Safari doesn’t zoom the page when the field takes focus.',
        ],
      },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    description:
      'Multi-line text that grows with what you write: prompts, captions, bios. It counts against maxLength, turning amber near the limit and red at it, and has a footer slot for a tool button.',
    file: 'textarea',
    exports: ['Textarea'],
    client: true,
    examples: [
      {
        name: 'TextareaPrompt',
        title: 'Prompt',
        description: 'The studio composer’s prompt: a tool in the footer, the counter on the right.',
        layout: 'stretch',
      },
      {
        name: 'TextareaAutosize',
        title: 'Autosize',
        description: 'Starts at minRows, grows to maxRows, then scrolls.',
        layout: 'stretch',
      },
      {
        name: 'TextareaLimit',
        title: 'Character limit',
        description:
          'Amber from 90% of maxLength, red at the limit. The counter is announced once it changes color.',
        layout: 'stretch',
      },
      { name: 'TextareaSizes', title: 'Sizes', layout: 'stretch' },
    ],
    api: [
      {
        name: 'Textarea',
        extends: 'textarea',
        description: 'className styles the wrapper; textareaClassName styles the <textarea>.',
        props: [
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Text size and padding.' },
          { name: 'minRows', type: 'number', default: '2', description: 'Height when empty, in lines.' },
          { name: 'maxRows', type: 'number', default: '8', description: 'Height it grows to before scrolling.' },
          { name: 'maxLength', type: 'number', description: 'Hard limit. Also turns on the counter.' },
          {
            name: 'showCount',
            type: 'boolean',
            default: 'true',
            description: 'Show used/max when maxLength is set.',
          },
          {
            name: 'warnAt',
            type: 'number',
            default: '0.9',
            description: 'Share of maxLength where the counter turns amber.',
          },
          { name: 'footer', type: 'ReactNode', description: 'Left side of the bottom row.' },
        ],
      },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Keep maxLength honest: use the limit the backend or the platform enforces (4000 for studio prompts, 150 for an Instagram bio).',
        ],
      },
    ],
  },
  {
    slug: 'field-button',
    name: 'Field button',
    category: 'Forms',
    status: 'new',
    description:
      'A setting as a field-shaped button: caption over value, a thumbnail, a price. It opens a picker (Popover, Sheet or Dialog) and flips to the inverse chip while that picker is open. The studio composer is a grid of these.',
    file: 'field-button',
    exports: ['FieldButton', 'fieldButtonVariants'],
    examples: [
      {
        name: 'FieldButtonComposer',
        title: 'Composer settings',
        description:
          'Each pill opens a Popover with ChoiceCards; picking closes it. Two per row on phones, three when the card is wide.',
        layout: 'stretch',
        minHeight: 300,
      },
      {
        name: 'FieldButtonEmpty',
        title: 'Nothing picked yet',
        description: 'empty draws a dashed outline, so a missing choice reads as a slot to fill.',
        layout: 'stretch',
      },
      {
        name: 'FieldButtonSizes',
        title: 'Sizes',
        description: 'md is 44px for dense rows; lg (52px) is the composer default.',
        layout: 'stretch',
      },
    ],
    api: [
      {
        name: 'FieldButton',
        extends: 'button',
        props: [
          {
            name: 'caption',
            type: 'ReactNode',
            required: true,
            description: 'What the setting is: “Model”, “Scene”.',
          },
          {
            name: 'value',
            type: 'ReactNode',
            required: true,
            description: 'The current choice in a word or two.',
          },
          { name: 'meta', type: 'ReactNode', description: 'Trailing detail such as a price.' },
          {
            name: 'thumb',
            type: 'ReactNode',
            description: 'An icon, or an <img> for photo choices, in the square on the left.',
          },
          { name: 'size', type: "'md' | 'lg'", default: "'lg'", description: '44 or 52px tall.' },
          {
            name: 'empty',
            type: 'boolean',
            default: 'false',
            description: 'Dashed outline for a choice not made yet.',
          },
          {
            name: 'chevron',
            type: 'boolean',
            default: 'true',
            description: 'The chevron that turns while the picker is open.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Enter', 'Space'], action: 'Opens the picker it triggers' },
      { keys: ['Esc'], action: 'Closes the picker and returns focus here' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Use it when the choice needs more room than a Select row: photos, descriptions, or a grid of options.',
          'Keep the value short. The full description belongs in the picker.',
          'Put it in a grid so pills wrap to new rows instead of scrolling sideways.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'The accessible name is caption, value and meta read in order: “Model, NB Pro, 170 cr”.',
          'As a Radix trigger it gets aria-expanded and aria-controls from the picker.',
        ],
      },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Forms',
    description:
      'Pick one option from a list that doesn’t fit on screen. The trigger looks like an Input; the list is a paper card that pops out of it, with room for a description and a price per option.',
    file: 'select',
    exports: [
      'Select',
      'SelectTrigger',
      'SelectValue',
      'SelectContent',
      'SelectItem',
      'SelectGroup',
      'SelectLabel',
      'SelectSeparator',
    ],
    primitive: '@radix-ui/react-select',
    client: true,
    examples: [
      {
        name: 'SelectModel',
        title: 'Model picker',
        description: 'Groups with kicker labels, the price as trailing meta. Only the label shows in the trigger.',
        layout: 'stretch',
      },
      { name: 'SelectWithDescriptions', title: 'Descriptions', layout: 'stretch' },
      {
        name: 'SelectLongList',
        title: 'Long lists',
        description: 'Cap the height and the list scrolls, with arrows at the ends for mouse users.',
        layout: 'stretch',
      },
      { name: 'SelectStates', title: 'Invalid and disabled', layout: 'stretch' },
      { name: 'SelectSizes', title: 'Sizes', layout: 'stretch', minHeight: 240 },
    ],
    api: [
      {
        name: 'Select',
        extends: 'Radix Select.Root',
        description: 'value, defaultValue, onValueChange, open, name, required, disabled.',
        props: [],
      },
      {
        name: 'SelectTrigger',
        extends: 'Radix Select.Trigger',
        props: [
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Matches Input heights.' },
          { name: 'leading', type: 'ReactNode', description: 'Icon or thumbnail before the value.' },
        ],
      },
      {
        name: 'SelectValue',
        extends: 'Radix Select.Value',
        props: [
          {
            name: 'placeholder',
            type: 'ReactNode',
            description: 'Shown in faint text until something is picked.',
          },
        ],
      },
      {
        name: 'SelectContent',
        extends: 'Radix Select.Content',
        props: [
          {
            name: 'ground',
            type: "'ink' | 'pink' | 'paper' | 'white'",
            default: "'paper'",
            description: 'Material of the list.',
          },
          {
            name: 'position',
            type: "'popper' | 'item-aligned'",
            default: "'popper'",
            description: 'popper opens below the trigger; item-aligned covers it like a native select.',
          },
          { name: 'sideOffset', type: 'number', default: '8', description: 'Gap between trigger and list.' },
        ],
      },
      {
        name: 'SelectItem',
        extends: 'Radix Select.Item',
        props: [
          { name: 'value', type: 'string', required: true, description: 'Option value.' },
          { name: 'description', type: 'ReactNode', description: 'One line under the label, list only.' },
          { name: 'meta', type: 'ReactNode', description: 'Trailing detail such as a price, list only.' },
          { name: 'leading', type: 'ReactNode', description: 'Icon or thumbnail before the label.' },
        ],
      },
      { name: 'SelectGroup · SelectLabel · SelectSeparator', props: [] },
    ],
    keyboard: [
      { keys: ['Space', 'Enter', '↓'], action: 'Opens the list on the selected option' },
      { keys: ['↑', '↓'], action: 'Moves between options' },
      { keys: ['Home', 'End'], action: 'First or last option' },
      { keys: ['A–Z'], action: 'Jumps to the option starting with the typed letters' },
      { keys: ['Enter'], action: 'Picks the option and closes' },
      { keys: ['Esc'], action: 'Closes without changing' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Five options or fewer that fit on one line? Use Segmented. Options that need a sentence each? ChoiceCards.',
          'Pass required to Select, not to the trigger. A Field passes disabled and the error state for you.',
        ],
      },
      { title: 'Responsive', items: ['On touch screens items grow to 48px tall.'] },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    description:
      'Turn one option on or off, or pick several from a list. The check is hand-drawn and draws itself in; a partly selected parent shows a marker dash.',
    file: 'checkbox',
    exports: ['Checkbox', 'CheckboxRow'],
    primitive: '@radix-ui/react-checkbox',
    client: true,
    examples: [
      { name: 'CheckboxBasic', title: 'With labels' },
      {
        name: 'CheckboxRows',
        title: 'Rows',
        description: 'CheckboxRow gives a label, a description and a trailing count. The whole row toggles.',
        layout: 'stretch',
      },
      {
        name: 'CheckboxIndeterminate',
        title: 'Select all',
        description: 'checked="indeterminate" when some, not all, are picked.',
        layout: 'stretch',
        minHeight: 380,
      },
      { name: 'CheckboxRequired', title: 'Required consent', layout: 'stretch' },
      { name: 'CheckboxSizes', title: 'Sizes' },
    ],
    api: [
      {
        name: 'Checkbox',
        extends: 'Radix Checkbox.Root',
        props: [
          { name: 'checked', type: "boolean | 'indeterminate'", description: 'Controlled state.' },
          { name: 'defaultChecked', type: 'boolean', description: 'Uncontrolled starting state.' },
          {
            name: 'onCheckedChange',
            type: "(checked: boolean | 'indeterminate') => void",
            description: 'Fires on toggle.',
          },
          {
            name: 'size',
            type: "'sm' | 'md'",
            default: "'md'",
            description: '18 or 22px box. The pressable area is 44px either way.',
          },
        ],
      },
      {
        name: 'CheckboxRow',
        extends: 'Checkbox',
        props: [
          { name: 'label', type: 'ReactNode', required: true, description: 'Row title.' },
          {
            name: 'description',
            type: 'ReactNode',
            description: 'One line under the title, linked with aria-describedby.',
          },
          { name: 'meta', type: 'ReactNode', description: 'Trailing detail on the title line.' },
        ],
      },
    ],
    keyboard: [{ keys: ['Space'], action: 'Toggles the focused checkbox' }],
    notes: [
      {
        title: 'Usage',
        items: [
          'Checkboxes wait for a Save or a submit. For a setting that applies the moment it flips, use Switch.',
          'Write the label as the thing that is true when checked: “Include captions”.',
        ],
      },
      {
        title: 'Motion',
        items: ['The check draws in 260ms and the box pops. Under reduced motion both appear at once.'],
      },
    ],
  },
  {
    slug: 'radio-group',
    name: 'Radio group',
    category: 'Forms',
    description:
      'One choice from a short list where every option needs a label you can read. Arrow keys move and select, like native radios.',
    file: 'radio-group',
    exports: ['RadioGroup', 'RadioGroupItem', 'RadioRow'],
    primitive: '@radix-ui/react-radio-group',
    client: true,
    examples: [
      {
        name: 'RadioGroupRows',
        title: 'Rows',
        description: 'RadioRow carries a description and a price; the whole row selects.',
        layout: 'stretch',
      },
      { name: 'RadioGroupInline', title: 'Inline' },
      { name: 'RadioGroupStates', title: 'Invalid and disabled', layout: 'stretch' },
      { name: 'RadioGroupSizes', title: 'Sizes' },
    ],
    api: [
      {
        name: 'RadioGroup',
        extends: 'Radix RadioGroup.Root',
        description:
          'value, defaultValue, onValueChange, name, required, disabled, orientation. Labelled by a surrounding Field or aria-label.',
        props: [],
      },
      {
        name: 'RadioGroupItem',
        extends: 'Radix RadioGroup.Item',
        props: [
          { name: 'value', type: 'string', required: true, description: 'Option value.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '18 or 22px circle.' },
        ],
      },
      {
        name: 'RadioRow',
        extends: 'RadioGroupItem',
        props: [
          { name: 'label', type: 'ReactNode', required: true, description: 'Row title.' },
          { name: 'description', type: 'ReactNode', description: 'One line under the title.' },
          { name: 'meta', type: 'ReactNode', description: 'Trailing detail, e.g. a price.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves into the group, onto the selected option' },
      { keys: ['↑', '↓', '←', '→'], action: 'Moves to the next option and selects it' },
      { keys: ['Space'], action: 'Selects the focused option' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Short labels that fit on one line side by side read better as Segmented. Options with a sentence and a price read better as ChoiceCards.',
        ],
      },
    ],
  },
  {
    slug: 'choice-cards',
    name: 'Choice cards',
    category: 'Forms',
    description:
      'Radio options as cards, for choices that need a price, a sentence or a picture: models, plans, modes. The picked card turns into the inverse chip with a pink check.',
    file: 'choice-cards',
    exports: ['ChoiceCards', 'ChoiceCard'],
    primitive: '@radix-ui/react-radio-group',
    client: true,
    examples: [
      { name: 'ChoiceCardsModels', title: 'List', layout: 'stretch' },
      {
        name: 'ChoiceCardsPlans',
        title: 'Grid',
        description:
          'The grid follows its container, not the window: one column in a sidebar, three in a wide panel.',
        layout: 'stretch',
      },
      { name: 'ChoiceCardsWithIcons', title: 'With icons', layout: 'stretch' },
      { name: 'ChoiceCardsWithPhotos', title: 'With photos', layout: 'stretch' },
    ],
    api: [
      {
        name: 'ChoiceCards',
        extends: 'Radix RadioGroup.Root',
        props: [
          {
            name: 'layout',
            type: "'list' | 'grid'",
            default: "'list'",
            description: 'grid: 1 column under 448px of container width, 2 up to 672px, then 3.',
          },
        ],
      },
      {
        name: 'ChoiceCard',
        extends: 'Radix RadioGroup.Item',
        props: [
          { name: 'value', type: 'string', required: true, description: 'Option value.' },
          { name: 'title', type: 'ReactNode', required: true, description: 'Card title.' },
          { name: 'description', type: 'ReactNode', description: 'One line under the title.' },
          { name: 'meta', type: 'ReactNode', description: 'Trailing detail on the title line.' },
          { name: 'media', type: 'ReactNode', description: 'An <img> or an icon in a 48px tile.' },
          { name: 'badge', type: 'ReactNode', description: 'Small label after the title.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves onto the selected card' },
      { keys: ['↑', '↓', '←', '→'], action: 'Moves to the next card and selects it' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Keep descriptions to one line, and the same length across cards, so the grid stays even.',
          'Lead with what changes between options (price, count), not what they share.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'Grid columns come from container queries, so the same component works in the composer sheet and a full page.',
        ],
      },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    description:
      'On or off for a setting that applies right away. The thumb squashes while pressed and springs across; on, the track takes the ground’s primary color.',
    file: 'switch',
    exports: ['Switch', 'SwitchRow'],
    primitive: '@radix-ui/react-switch',
    client: true,
    playground: 'SwitchPlayground',
    examples: [
      { name: 'SwitchBasic', title: 'Basic' },
      {
        name: 'SwitchRows',
        title: 'Settings rows',
        description: 'SwitchRow puts the label and description on the left; the whole row toggles.',
        layout: 'stretch',
      },
      {
        name: 'SwitchStateText',
        title: 'State text',
        description: 'Tiny on and off text in the track, for places where color alone would carry the state.',
      },
    ],
    api: [
      {
        name: 'Switch',
        extends: 'Radix Switch.Root',
        props: [
          { name: 'checked', type: 'boolean', description: 'Controlled state.' },
          { name: 'defaultChecked', type: 'boolean', description: 'Uncontrolled starting state.' },
          { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Fires on toggle.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '40×24 or 52×30px.' },
          {
            name: 'showStateText',
            type: 'boolean',
            default: 'false',
            description: 'on/off text inside the md track.',
          },
        ],
      },
      {
        name: 'SwitchRow',
        extends: 'Switch',
        props: [
          { name: 'label', type: 'ReactNode', required: true, description: 'Setting name.' },
          { name: 'description', type: 'ReactNode', description: 'What changes when it is on.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Space'], action: 'Toggles' },
      { keys: ['Enter'], action: 'Toggles' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'A switch acts immediately. If nothing happens until Save, use a Checkbox.',
          'Name the setting, not the state: “Hide failed generations”, not “On”.',
        ],
      },
      {
        title: 'Motion',
        items: ['The thumb travels with the pop curve and stretches while held. Under reduced motion it jumps.'],
      },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Forms',
    description:
      'Pick a value on a scale by dragging: clip length, a price range, a zoom. A bubble shows the value while you drag, and marks label the stops.',
    file: 'slider',
    exports: ['Slider'],
    primitive: '@radix-ui/react-slider',
    client: true,
    examples: [
      { name: 'SliderDuration', title: 'Steps and marks', layout: 'stretch' },
      {
        name: 'SliderRange',
        title: 'Range',
        description: 'Two values, two thumbs. minStepsBetweenThumbs keeps them from crossing.',
        layout: 'stretch',
      },
      { name: 'SliderAlwaysVisible', title: 'Value always shown', layout: 'stretch' },
      { name: 'SliderStates', title: 'Keyboard and disabled', layout: 'stretch' },
    ],
    api: [
      {
        name: 'Slider',
        extends: 'Radix Slider.Root',
        description:
          'value and defaultValue are arrays: one number per thumb. min, max, step, onValueChange, onValueCommit, disabled.',
        props: [
          {
            name: 'format',
            type: '(value: number) => ReactNode',
            description: 'Formats the bubble and mark labels.',
          },
          {
            name: 'formatValueText',
            type: '(value: number) => string',
            description: 'What a screen reader hears. Defaults to format when it returns text.',
          },
          {
            name: 'showValue',
            type: "'auto' | 'always' | 'never'",
            default: "'auto'",
            description: 'auto shows the bubble while dragging or keyboard-focused.',
          },
          {
            name: 'marks',
            type: '{ value: number; label?: ReactNode }[]',
            description: 'Dots on the track and labels under it.',
          },
          { name: 'thumbLabels', type: 'string[]', description: 'Accessible names for the thumbs of a range.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['←', '↓'], action: 'Down one step' },
      { keys: ['→', '↑'], action: 'Up one step' },
      { keys: ['Page Down', 'Page Up'], action: 'Ten steps' },
      { keys: ['Home', 'End'], action: 'Minimum or maximum' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Use a slider when the exact number matters less than roughly where it sits. For three or four exact values, Segmented or NumberStepper is faster.',
        ],
      },
      {
        title: 'Responsive',
        items: [
          'The thumb is 22px, but the whole 44px-tall row takes a press, so it works under a thumb on a phone.',
        ],
      },
    ],
  },
  {
    slug: 'segmented',
    name: 'Segmented',
    category: 'Forms',
    description:
      'Two to five short options side by side, one always selected: aspect ratio, resolution, billing period. The selection is an inverse chip that slides to the option you pick.',
    file: 'segmented',
    exports: ['Segmented'],
    primitive: '@radix-ui/react-toggle-group',
    client: true,
    playground: 'SegmentedPlayground',
    examples: [
      { name: 'SegmentedPill', title: 'Pill', layout: 'stretch', minHeight: 200 },
      {
        name: 'SegmentedBlock',
        title: 'Block with a second line',
        description: 'block adds a sub line: a price, a size.',
        layout: 'stretch',
        minHeight: 220,
      },
      {
        name: 'SegmentedIcons',
        title: 'Icons only',
        description: 'Give every option an aria-label when its label is an icon.',
      },
      { name: 'SegmentedBilling', title: 'On pink', ground: 'pink', layout: 'stretch' },
    ],
    api: [
      {
        name: 'Segmented',
        props: [
          {
            name: 'options',
            type: '{ value; label; sub?; icon?; disabled?; aria-label? }[]',
            required: true,
            description: 'The choices, in order.',
          },
          { name: 'value', type: 'string', description: 'Controlled value.' },
          {
            name: 'defaultValue',
            type: 'string',
            default: 'first option',
            description: 'Uncontrolled starting value.',
          },
          {
            name: 'onValueChange',
            type: '(value) => void',
            description: 'Fires with the new value. Clicking the selected option does nothing.',
          },
          {
            name: 'variant',
            type: "'pill' | 'block'",
            default: "'pill'",
            description: 'One line on a round track, or two lines on a softer one.',
          },
          {
            name: 'size',
            type: "'sm' | 'md' | 'lg'",
            default: "'md'",
            description: 'Pill: 36, 44, 48px. Block: 44, 52, 60px.',
          },
          {
            name: 'fit',
            type: "'fill' | 'content'",
            default: "'fill'",
            description:
              'fill stretches to the container and splits it equally. content sizes each option to its label and hugs them, so long labels never truncate while they fit at all.',
          },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables every option.' },
          { name: 'aria-label', type: 'string', description: 'Needed outside a Field.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['Tab'], action: 'Moves onto the control' },
      { keys: ['←', '→'], action: 'Moves between options' },
      { keys: ['Space', 'Enter'], action: 'Selects the focused option' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Every option must fit without truncating at 390px. If one doesn’t, use Select.',
          'Options are equal width. Keep labels about the same length.',
        ],
      },
      {
        title: 'Motion',
        items: ['The chip slides with a snappy spring (framer-motion layoutId). Under reduced motion it jumps.'],
      },
    ],
  },
  {
    slug: 'number-stepper',
    name: 'Number stepper',
    category: 'Forms',
    description:
      'Minus, value, plus for small counts: photos per run, seconds of video. The value is a spinbutton, holding a button counts faster, and the new number slides in from the side it came from.',
    file: 'number-stepper',
    exports: ['NumberStepper'],
    client: true,
    examples: [
      {
        name: 'NumberStepperPhotos',
        title: 'Photos per run',
        description: 'step 3 between 3 and 12, formatted as “6 photos”.',
      },
      {
        name: 'NumberStepperWithGenerate',
        title: 'Next to Generate',
        description: 'The composer’s action bar: the count drives the price on the button.',
        layout: 'stretch',
      },
      { name: 'NumberStepperSizes', title: 'Sizes' },
      { name: 'NumberStepperDisabled', title: 'Disabled' },
    ],
    api: [
      {
        name: 'NumberStepper',
        props: [
          { name: 'value', type: 'number', description: 'Controlled value.' },
          { name: 'defaultValue', type: 'number', default: 'min', description: 'Uncontrolled starting value.' },
          {
            name: 'onValueChange',
            type: '(value: number) => void',
            description: 'Fires on each step, including held repeats.',
          },
          {
            name: 'min',
            type: 'number',
            default: '0',
            description: 'Lowest value. The minus button disables there.',
          },
          { name: 'max', type: 'number', default: 'Infinity', description: 'Highest value.' },
          { name: 'step', type: 'number', default: '1', description: 'Amount per press.' },
          {
            name: 'values',
            type: 'readonly number[]',
            description:
              'Allowed values when they aren’t evenly spaced, e.g. [1, 3, 6, 9, 12]. Overrides min, max and step; a stray value snaps to the nearest one.',
          },
          { name: 'format', type: '(value: number) => ReactNode', description: 'What the pill shows.' },
          {
            name: 'formatValueText',
            type: '(value: number) => string',
            description: 'What a screen reader hears.',
          },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 36, 44 or 52px.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Blocks every change.' },
          { name: 'aria-label', type: 'string', description: 'Needed outside a Field.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['↑', '→'], action: 'Up one step' },
      { keys: ['↓', '←'], action: 'Down one step' },
      { keys: ['Page Up', 'Page Down'], action: 'Five steps' },
      { keys: ['Home', 'End'], action: 'Minimum or maximum' },
    ],
    notes: [
      {
        title: 'Accessibility',
        items: [
          'The minus and plus buttons are skipped by Tab; keyboard users change the value with arrow keys on the spinbutton, as the ARIA pattern expects.',
        ],
      },
    ],
  },
  {
    slug: 'chips',
    name: 'Chips',
    category: 'Forms',
    description:
      'Compact toggles for filters and quick picks, and removable tags. Chip stands alone, ChipGroup shares one value or many, TagChip carries a remove button.',
    file: 'chips',
    exports: ['Chip', 'ChipGroup', 'ChipGroupItem', 'TagChip', 'chipVariants'],
    primitive: '@radix-ui/react-toggle-group',
    client: true,
    examples: [
      {
        name: 'ChipsFilters',
        title: 'Filters',
        description: 'type="multiple": any number on. A check replaces the icon while a chip is on.',
      },
      {
        name: 'ChipsSingleScroll',
        title: 'One at a time, scrolling',
        description: 'scroll keeps a long row on one line with faded edges instead of wrapping.',
        layout: 'stretch',
        minHeight: 180,
      },
      { name: 'ChipsToggle', title: 'Standalone' },
      {
        name: 'ChipsTags',
        title: 'Removable tags',
        description: 'Backspace or Delete on a focused remove button removes the tag.',
        layout: 'stretch',
      },
    ],
    api: [
      {
        name: 'Chip',
        extends: 'button',
        props: [
          { name: 'pressed', type: 'boolean', description: 'Controlled state.' },
          {
            name: 'defaultPressed',
            type: 'boolean',
            default: 'false',
            description: 'Uncontrolled starting state.',
          },
          { name: 'onPressedChange', type: '(pressed: boolean) => void', description: 'Fires on toggle.' },
          { name: 'icon', type: 'ReactNode', description: 'Leading icon, swapped for a check while on.' },
          { name: 'count', type: 'ReactNode', description: 'Trailing count.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '32 or 40px (44px pressable).' },
        ],
      },
      {
        name: 'ChipGroup',
        extends: 'Radix ToggleGroup.Root',
        description: 'type="single" or type="multiple", with value, defaultValue and onValueChange.',
        props: [
          {
            name: 'scroll',
            type: 'boolean',
            default: 'false',
            description: 'One scrolling line with faded edges instead of wrapping.',
          },
        ],
      },
      {
        name: 'ChipGroupItem',
        extends: 'Radix ToggleGroup.Item',
        props: [
          { name: 'value', type: 'string', required: true, description: 'Item value.' },
          { name: 'icon', type: 'ReactNode', description: 'Leading icon.' },
          { name: 'count', type: 'ReactNode', description: 'Trailing count.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Chip size.' },
        ],
      },
      {
        name: 'TagChip',
        extends: 'span',
        props: [
          { name: 'onRemove', type: '() => void', description: 'Shows the remove button.' },
          {
            name: 'removeLabel',
            type: 'string',
            description: 'Accessible name of the remove button. Defaults to “Remove” and the tag text.',
          },
          { name: 'icon', type: 'ReactNode', description: 'Leading icon.' },
        ],
      },
    ],
    keyboard: [
      { keys: ['←', '→'], action: 'Moves between chips in a group' },
      { keys: ['Space', 'Enter'], action: 'Toggles the focused chip' },
      { keys: ['Backspace', 'Delete'], action: 'Removes a tag from its focused remove button' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'In a single-choice ChipGroup, ignore the empty value Radix sends when the pressed chip is clicked again, as the example does, so something stays picked.',
          'Counts help people pick filters that return something. Leave them out when they’re expensive to compute.',
        ],
      },
    ],
  },
  {
    slug: 'dropzone',
    name: 'Dropzone',
    category: 'Forms',
    description:
      'Drop a file or pick one: the face upload, a reference photo, a product shot. It checks type and size before anything uploads, then shows progress and a preview. The upload itself stays in your code.',
    file: 'dropzone',
    exports: ['Dropzone', 'formatBytes'],
    client: true,
    examples: [
      {
        name: 'DropzoneFaceUpload',
        title: 'Face upload',
        description:
          'Drag a photo onto it or choose one: the dashes march while a file hovers, then a stand-in upload runs to a preview.',
        layout: 'stretch',
        minHeight: 280,
      },
      { name: 'DropzoneStates', title: 'Every state', layout: 'stretch' },
      {
        name: 'DropzoneNarrow',
        title: 'In a narrow column',
        description: 'Below 512px of container width the layout stacks and centers.',
        layout: 'stretch',
      },
    ],
    api: [
      {
        name: 'Dropzone',
        extends: 'div',
        props: [
          {
            name: 'accept',
            type: 'string',
            description: 'Same syntax as <input accept>: "image/png,image/jpeg", "image/*", ".heic".',
          },
          { name: 'maxSize', type: 'number', description: 'Largest file in bytes.' },
          { name: 'multiple', type: 'boolean', default: 'false', description: 'Accept several files at once.' },
          { name: 'maxFiles', type: 'number', description: 'With multiple, the most files per drop.' },
          {
            name: 'onFiles',
            type: '(files: File[]) => void',
            description: 'Files that passed the checks. Start your upload here.',
          },
          {
            name: 'onReject',
            type: '(rejections: DropzoneRejection[]) => void',
            description: 'Files that failed, each with a reason and a sentence.',
          },
          {
            name: 'status',
            type: "'idle' | 'uploading' | 'error' | 'done'",
            default: "'idle'",
            description: 'Drive it from your upload.',
          },
          { name: 'progress', type: 'number', default: '0', description: '0 to 100 while uploading.' },
          { name: 'fileName', type: 'string', description: 'Shown while uploading and when done.' },
          { name: 'previewUrl', type: 'string | null', description: 'Thumbnail when done.' },
          { name: 'error', type: 'ReactNode', description: 'Your own error, e.g. from the server.' },
          {
            name: 'title · hint · icon · buttonLabel',
            type: 'ReactNode / string',
            description: 'Empty-state copy and the picker button text.',
          },
          { name: 'onRemove', type: '() => void', description: 'Shows Remove when done.' },
          { name: 'onCancel', type: '() => void', description: 'Shows Cancel while uploading.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Ignores drops and clicks.' },
        ],
      },
    ],
    keyboard: [{ keys: ['Tab', 'Enter'], action: 'The picker button opens the file dialog' }],
    notes: [
      {
        title: 'Usage',
        items: [
          'Put the rules in the hint before anyone uploads: which formats, how big, what the photo should show.',
          'Rejection messages name the file and the limit, so the fix is obvious.',
        ],
      },
      {
        title: 'Accessibility',
        items: [
          'Dragging is optional: the picker button does everything a drop does. Progress is a real progressbar and state changes are announced.',
        ],
      },
    ],
  },
  {
    slug: 'search-field',
    name: 'Search field',
    category: 'Forms',
    description:
      'A round search input with a clear button once there’s text, Escape to clear and Enter to search. It can show a spinner while results load and a shortcut hint while empty.',
    file: 'search-field',
    exports: ['SearchField'],
    client: true,
    examples: [
      { name: 'SearchFieldBasic', title: 'Enter to search', layout: 'stretch', minHeight: 200 },
      {
        name: 'SearchFieldFiltering',
        title: 'Live filtering',
        description: 'Filter as you type and show the spinner while results update.',
        layout: 'stretch',
        minHeight: 360,
      },
      { name: 'SearchFieldSizes', title: 'Sizes and shortcut hint', layout: 'stretch', minHeight: 240 },
    ],
    api: [
      {
        name: 'SearchField',
        extends: 'input',
        description: 'className styles the wrapper; inputClassName styles the <input>. ref points at the <input>.',
        props: [
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height 36, 44 or 52px.' },
          { name: 'onSearch', type: '(query: string) => void', description: 'Enter pressed.' },
          {
            name: 'onClear',
            type: '() => void',
            description: 'The clear button or Escape emptied the field. A normal change event with "" fires too.',
          },
          {
            name: 'loading',
            type: 'boolean',
            default: 'false',
            description: 'Spinner instead of the search icon.',
          },
          {
            name: 'shortcut',
            type: "'/' | 'mod+k'",
            description: 'Focuses the field from anywhere and shows the key hint while empty.',
          },
          {
            name: 'bindShortcut',
            type: 'boolean',
            default: 'true',
            description: 'false shows the hint without listening, when a parent already handles the key.',
          },
        ],
      },
    ],
    keyboard: [
      { keys: ['Enter'], action: 'Runs onSearch' },
      { keys: ['Esc'], action: 'Clears the text; when empty, lets a surrounding dialog close' },
      { keys: ['/', '⌘ K'], action: 'Focuses the field, when shortcut is set' },
    ],
    notes: [
      {
        title: 'Usage',
        items: [
          'Placeholder says what is searched and how much of it: “Search 151 looks”. Give it an aria-label too, since the placeholder disappears.',
        ],
      },
    ],
  },
];
