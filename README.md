# Shafiul UI

A private React 19 and TypeScript component library with interactive documentation.

[Dark preview](docs/dark.png) · [Light preview](docs/light.png) · [Interactive examples in TSX](docs/examples.tsx)

| Dark | Light |
| --- | --- |
| ![Component documentation in dark mode](docs/dark.png) | ![Component documentation in light mode](docs/light.png) |

## Run locally

Use Node 24 and npm. From the repository root run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Browse the 16 components or press Cmd/Ctrl+K to search. Each section has a live preview, the complete example source, a usage snippet and a props table. Copy a section link from the sidebar to share it. The theme switch remembers your choice. Explore Introduction, Colours and Tokens under Foundations for setup instructions and live theme values.

## Use in another project

Run `npm pack` here. Install the resulting tarball from your React 19 app with `npm install ../design-system/shafiul-ui-0.1.0.tgz`, adjusting the relative path. No registry publication is required. Import the stylesheet once.

```tsx
import '@shafiul/ui/styles.css'
import { Card, Metric, Button } from '@shafiul/ui'

export function Quote({ refresh }: { refresh: () => void }) {
  return (
    <div data-theme="light">
      <Card>
        <Metric label="BTC / USD" value="$68,514.22" change={1.84} />
        <Button onClick={refresh}>Refresh</Button>
      </Card>
    </div>
  )
}
```

The default theme is dark. Set `data-theme="light"` or `data-theme="dark"` on the document or a subtree. Apply `--sm-background` and `--sm-primary` to your own page shell. Import `@shafiul/ui/tokens.css` alone for non-React consumers. The 23 semantic colours come from [Market Dashboard](https://github.com/Shafiul23/market-dashboard/blob/95a54521092c1f0144546d2c1a56b7ccabe7c7d3/src/index.css), with the prefix changed from `--color-` to `--sm-`. Shared gold control values are inherited. Use accent-text for text on canvas, on-accent for gold fills and control for interactive borders. Reserve divider for decorative rules.

## Component guide

See [typed props](src/index.tsx) and [working examples](docs/examples.tsx). Native controls accept React event handlers.

| Component | Use |
| --- | --- |
| Button | Set variant to primary, secondary or quiet. Defaults to type button. Set type submit for forms. |
| IconButton | Supply a descriptive label and an icon child. Use aria-pressed for toggles. |
| TextField | Supply label and optional hint or error. Error replaces hint and sets aria-invalid. |
| Select | Pass label, options, value and onValueChange for the animated listbox. Use option children and onChange for a native select. |
| Checkbox | Pass label and checked or defaultChecked for a form choice. |
| Switch | Same props as Checkbox for a setting applied immediately. |
| SegmentedControl | Supply label, unique string options, value and onChange. Use arrow keys within the radio group. |
| Card | Group related content. Add a heading for each distinct section. |
| Badge | Label a state with text and a neutral, positive, negative or warning tone. |
| Notice | Use the same tones for feedback. Negative alerts interrupt, so avoid streaming updates here. |
| Metric | Supply label, preformatted value and optional numeric change in percent. Pass 1.2 for +1.2%. |
| DepthBar | Supply fraction from 0 to 1 and side bid or ask. Include the number separately for assistive technology. |
| DataTable | Provide caption and semantic thead and tbody children. Set scope on headers. Wide tables scroll within a focusable region. |
| Disclosure | Pass a title and optional detail as children. Native summary toggles with Enter or Space. |
| Dialog | Supply trigger text, title and body children. Native modal supports Escape and restores focus to the trigger. |
| Modal | Control visibility with open and onClose. Supply a title, form and actions for tasks that need validation before closing. |

## Why these components

The reusable pieces are selection, state, formatted values and proportional bars. Keep exchange subscriptions, rounding, sorting and virtualisation in the application.

[Carbon](https://carbondesignsystem.com/components/overview/) informed the choice of table and status patterns. [GOV.UK](https://design-system.service.gov.uk/components/) informed labelled fields and errors. [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/) informed keyboard expectations. The optional custom Select uses a button with combobox semantics and an associated listbox. Native select, radio, dialog and details elements keep browser behaviour intact. Use a searchable input or grid when a product needs search or cell navigation.

## Verification and contributions

```sh
npx playwright-core install chromium
npm run check
npm pack --dry-run
```

Set CHROME_PATH to use an existing Chromium executable. The check builds ESM and declarations in dist, type-checks the examples and builds the static catalogue in site. Playwright tests the production site at 375 and 1280 pixels in both themes, with axe scans of the initial views. Automated checks cannot verify screen reader quality. Before release, review VoiceOver, zoom, forced colours and Safari manually.

For each new component, add a typed export, scoped styles, a catalogue example and a behaviour check. To refresh the README previews run `PREVIEW=1 npm run check` on macOS or Linux and copy /tmp/Dark1280.png and /tmp/Light1280.png to docs/dark.png and docs/light.png.
