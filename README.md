# Mosh UI

Mosh UI is the React component library from [Phottly](https://github.com/nyyhao/phottly), a battle-tested web and iOS app that we've just open-sourced. This package contains the web components, their styles, and an interactive gallery.

![The Mosh UI gallery showing 58 components on ink, pink, paper and white backgrounds](docs/gallery.webp)

Try **58 component pages**, seven guides, and two interactive examples. Search with **⌘K** or **Ctrl+K**, switch the preview background, or open the code tab to copy an example. The poster editor and the sharing dialog show how the components fit together on desktop and mobile.

## Run the gallery

Use Node.js 24 and npm. No keys or backend services are required.

```sh
git clone https://github.com/nyyhao/mosh-ui.git
cd mosh-ui
npm ci --ignore-scripts
npm run dev
```

Open [localhost on port 3200](http://127.0.0.1:3200/mosh). The gallery uses Next.js. The components work independently in React 19 projects with Tailwind CSS 4.1 or later in the 4.x series.

## Use it in your app

Build a local package from this checkout.

```sh
npm pack
```

From your React project, install the resulting archive. Adjust the relative path if the repositories are in different folders.

```sh
npm install ../mosh-ui/nyyhao-mosh-ui-1.0.0.tgz
```

In your main CSS file, import the stylesheet after Tailwind. It includes the font files through Fontsource and tells Tailwind where to find the component classes.

```css
@import 'tailwindcss';
@import '@nyyhao/mosh-ui/styles.css';
```

This example uses the same button on two backgrounds. The nearest `Ground` sets the colors of the controls inside it.

```tsx
import { Button } from '@nyyhao/mosh-ui/button';
import { Ground } from '@nyyhao/mosh-ui/ground';

export function PrintActions() {
  return (
    <Ground tone="ink" className="flex items-center gap-6 p-8">
      <Button>Print a copy</Button>
      <Ground tone="pink" className="rounded-3xl p-4">
        <Button>Share a link</Button>
      </Ground>
    </Ground>
  );
}
```

- **Grounds** are `ink`, `pink`, `paper`, and `white`. Use `data-ground` to apply the tokens to existing markup.
- **Components** are available under individual paths and from `@nyyhao/mosh-ui`. Import icons from `@nyyhao/mosh-ui/icons`. Wrap the app in `IconProvider` for Phottly's bold icon weight.
- **Fonts** are Rethink Sans, DM Sans, Permanent Marker, and Pirata One. Override the `--mosh-font-*` variables to use your own typefaces.
- **Examples** that use Next.js navigation or image helpers can use your framework's equivalents. The demo artwork in `@nyyhao/mosh-ui/examples/art` consists of geometric illustrations generated in code.

## Source and verification

| Path                                                                    | Contents                                            |
| ----------------------------------------------------------------------- | --------------------------------------------------- |
| [Components](src/components/mosh)                                       | React components, hooks, and tests                  |
| [Styles](src/components/mosh/styles)                                    | Color tokens, typography, motion, and utilities     |
| [Gallery](src/app/mosh)                                                 | Examples, playgrounds, and keyboard guidance        |
| [Patterns](src/app/mosh/_docs/patterns)                                 | Poster editor and sharing dialog                    |
| [Phottly studio](https://github.com/nyyhao/phottly/tree/main/apps/mosh) | The full SaaS app with its own copy of this library |

```sh
npm run check
npm run build
npm run start
```

The checks cover the gallery registry, example syntax, component APIs, keyboard interaction, reduced motion, and token contrast. The package build checks relative ESM imports. `npm run build` also generates the documentation site.

## License

[MIT](LICENSE). The fonts and other dependencies retain their respective licenses.
