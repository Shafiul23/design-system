/// <reference types="vite/client" />
import { categories } from "./guidance";
import * as demos from "./examples";
import source from "./examples.tsx?raw";

function entry(
  name: string,
  description: string,
  usage: string,
  props: string[][],
  imports = name,
) {
  const id = name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  const key = (name + "Demo") as keyof typeof demos;
  const code = source
    .split("export function " + key + "(")[1]
    .split("export function")[0]
    .trim();
  return {
    name,
    id,
    description,
    usage,
    props,
    Demo: demos[key],
    code:
      'import React, { useState } from "react";\nimport { ' +
      imports +
      ' } from "@shafiul23/atoms";\nimport "@shafiul23/atoms/styles.css";\n\nexport function ' +
      key +
      "(" +
      code,
  };
}
const label = [
  "label",
  "string",
  "Names the control for users and assistive technology.",
];
const field = [
  label,
  ["hint", "string", "Shows extra guidance below the field."],
  ["error", "string", "Replaces the hint and marks the field as invalid."],
];
const choice = [
  label,
  ["defaultChecked", "boolean", "Sets the initial state."],
  ["checked", "boolean", "Controls the current state. Pair with onChange."],
  [
    "disabled",
    "boolean",
    "Prevents changes and removes the control from the tab order.",
  ],
];
const tone = [
  [
    "tone",
    "neutral | positive | warning | negative",
    "Sets the status colour. Defaults to neutral.",
  ],
];
const catalogue = [
  entry(
    "Button",
    "Triggers an action or event when clicked or activated with the keyboard.",
    "<Button onClick={handleSave}>Save changes</Button>",
    [
      ["leadingIcon / trailingIcon", "ReactNode", "Decorative icons."],
      ["shape / radius", "rounded | pill / CSS length", "Corner treatment."],
      [
        "variant",
        "primary | secondary | quiet",
        "Sets the visual emphasis. Defaults to primary.",
      ],
      [
        "size",
        "small | medium | large",
        "Defaults to medium. Use large for prominent touch actions.",
      ],
      [
        "loading",
        "boolean",
        "Disables activation and shows a spinner. Keep the label in place.",
      ],
      ["fullWidth", "boolean", "Stretch across the parent container."],
      ["disabled", "boolean", "Prevents interaction and dims the button."],
      [
        "type",
        "button | submit | reset",
        "Defaults to button. Use submit to send a form.",
      ],
      ["onClick", "MouseEventHandler", "Runs when the button is activated."],
    ],
  ),
  entry(
    "IconButton",
    "Uses a single icon for a familiar action. Try toggling the favourite star.",
    '<IconButton label="Favourite">☆</IconButton>',
    [
      label,
      ["aria-pressed", "boolean", "Exposes the state of a toggle button."],
      ["variant", "primary | secondary | quiet", "Defaults to quiet."],
    ],
  ),
  entry(
    "TextField",
    "Collects a single line of text. Type more than 24 characters to see validation.",
    '<TextField label="Email" type="email" />',
    field,
  ),
  entry(
    "Select",
    "Lets users choose one option from a list. Use the arrow keys to explore, Enter to select and Escape to cancel.",
    '<Select label="Plan" value={plan} options={plans} onValueChange={setPlan} />',
    [
      [
        "labelPlacement",
        "stacked | inline",
        "Position the label above or beside the control.",
      ],
      ...field,
      [
        "options",
        "{ label: string, value: string }[]",
        "Supplies the dropdown choices. For a native select, pass option children instead.",
      ],
      ["value", "string", "Matches the selected option’s value."],
      [
        "onValueChange",
        "(value: string) => void",
        "Receives the selected value in dropdown mode.",
      ],
    ],
  ),
  entry(
    "Checkbox",
    "Lets users select any number of independent choices. Press Space to toggle a focused box.",
    '<Checkbox label="Send me updates" defaultChecked />',
    choice,
  ),
  entry(
    "Switch",
    "Turns a setting on or off immediately. Keep its label the same in both states.",
    '<Switch label="Notifications" />',
    choice,
  ),
  entry(
    "SegmentedControl",
    "Shows a small set of mutually exclusive choices. Move between them with the arrow keys.",
    '<SegmentedControl label="View" options={["List", "Grid"]}\n  value={view} onChange={setView} />',
    [
      label,
      ["options", "string[]", "Provide unique, short labels."],
      ["value", "string", "The selected label."],
      ["onChange", "(value: string) => void", "Updates the selection."],
    ],
  ),
  entry(
    "Card",
    "Groups related content and actions on a single surface.",
    "<Card><h3>Monthly report</h3><p>Ready to view.</p></Card>",
    [
      ["children", "ReactNode", "Content inside the card."],
      ["className", "string", "Adds layout styles to the outer div."],
    ],
    "Card, CardHeader, CardBody, CardFooter, Button",
  ),
  entry(
    "Badge",
    "Summarises a status in a few words. Connect to see the status change.",
    '<Badge tone="positive">Online</Badge>',
    [
      ...tone,
      ["indicator", "boolean", "Include a status dot."],
      ["leadingIcon", "ReactNode", "Decorative icon."],
      ["variant", "subtle | solid | outlined", "Visual emphasis."],
      ["size", "small | medium", "Badge size."],
    ],
    "Badge, Button",
  ),
  entry(
    "Notice",
    "Displays feedback near the action that caused it. Save or undo to change the message.",
    '<Notice tone="positive">Profile updated.</Notice>',
    [
      ...tone,
      [
        "children",
        "ReactNode",
        "Announced as a status, or an alert for the negative tone.",
      ],
    ],
    "Notice, Button",
  ),
  entry(
    "Metric",
    "Pairs a formatted value with an optional percentage change. Switch periods to compare results.",
    '<Metric label="Visitors" value="1,240" change={3.2} />',
    [
      ["label", "string", "Describes the measurement."],
      ["value", "string", "Format the value and units before passing it in."],
      ["change", "number", "Signed percentage. Pass 5 for a 5% increase."],
    ],
    "Metric, SegmentedControl",
  ),
  entry(
    "DepthBar",
    "Visualises a proportion. Drag the slider to change the volume.",
    '<DepthBar side="bid" fraction={0.65} />',
    [
      [
        "fraction",
        "number",
        "Clamped between 0 and 1. Include a visible numeric label alongside the bar.",
      ],
      ["side", "bid | ask", "Sets the bar to the positive or negative colour."],
    ],
  ),
  entry(
    "DataTable",
    "Organises data for comparison. Select the Team heading to reverse the sort order.",
    '<DataTable caption="Teams">{headers}{body}</DataTable>',
    [
      ["caption", "string", "Names the table and its scrollable region."],
      [
        "children",
        "ReactNode",
        "Use thead and tbody with scoped column and row headers.",
      ],
    ],
    "DataTable, Button",
  ),
  entry(
    "Disclosure",
    "Keeps extra information available behind an expandable heading.",
    '<Disclosure title="Details">Updated yesterday.</Disclosure>',
    [
      ["title", "string", "The summary that toggles the content."],
      ["children", "ReactNode", "Revealed on click, Enter or Space."],
    ],
  ),
  entry(
    "Dialog",
    "Opens a modal for a focused task. Press Escape or use Close to return to the trigger.",
    '<Dialog trigger="View details" title="Report">Export ready.</Dialog>',
    [
      ["trigger", "string", "Text on the button that opens the dialog."],
      ["title", "string", "Visible heading and accessible name."],
      ["children", "ReactNode", "Content above the built-in close button."],
    ],
  ),

  entry(
    "Modal",
    "Use a controlled modal for a form or confirmation. Try renaming the workspace, then save your changes or press Escape to discard them.",
    '<Modal open={open} onClose={() => setOpen(false)} title="Edit profile">\n  {profileForm}\n</Modal>',
    [
      [
        "open",
        "boolean",
        "Shows the modal and keeps focus inside until it closes.",
      ],
      [
        "onClose",
        "() => void",
        "Set open to false when the user presses Escape or activates Close.",
      ],
      ["title", "string", "Provides the visible heading and accessible name."],
      [
        "children",
        "ReactNode",
        "Supply the content and actions. Close after a successful save by setting open to false.",
      ],
    ],
    "Modal, Button, TextField",
  ),
  entry(
    "TextArea",
    "Collect a longer reply and show guidance as someone types.",
    '<TextArea label="Notes" rows={5} />',
    [
      ...field,
      ["rows", "number", "Initial visible lines. Defaults to four."],
      [
        "value / onChange",
        "textarea props",
        "Use a string and a native change handler for controlled text.",
      ],
    ],
  ),
  entry(
    "RadioGroup",
    "Offer mutually exclusive choices with visible labels.",
    '<RadioGroup label="Delivery" options={options} value={delivery} onChange={setDelivery} />',
    [
      label,
      [
        "options",
        "{label, value, disabled?}[]",
        "Use unique string values. Disabled options remain visible.",
      ],
      ["value", "string", "Selected option value."],
      ["onChange", "(value: string) => void", "Store the new selection."],
      [
        "name",
        "string",
        "Field name for form submission. Generated when omitted.",
      ],
      [
        "required / disabled",
        "boolean",
        "Require a selection or disable the entire fieldset.",
      ],
    ],
  ),
  entry(
    "Slider",
    "Set a numeric value within a range using touch, mouse or keyboard.",
    '<Slider label="Brightness" value={level} onChange={setLevel} />',
    [
      label,
      ["min / max", "number", "Range boundaries. Defaults to 0 and 100."],
      ["step", "number", "Positive increment. Defaults to 1."],
      ["value", "number", "Supply an in-range value aligned to the step."],
      [
        "onChange",
        "(value: number) => void",
        "Receives a number during dragging.",
      ],
      [
        "format",
        "(value: number) => string",
        "Adds units to the readout and accessible value.",
      ],
      [
        "name / disabled",
        "string / boolean",
        "Form field name and disabled state.",
      ],
    ],
  ),
  entry(
    "Tabs",
    "Switch between related panels without losing edits.",
    '<Tabs label="Settings" items={items} value={tab} onChange={setTab} />',
    [
      label,
      [
        "items",
        "{id, label, content}[]",
        "Unique string IDs, short text labels and React panel content.",
      ],
      [
        "value",
        "string",
        "Active ID. Unknown IDs fall back to the first panel.",
      ],
      [
        "onChange",
        "(id: string) => void",
        "Update the active ID immediately on selection.",
      ],
    ],
    "Tabs, TextField, Switch, Checkbox",
  ),
  entry(
    "Pagination",
    "Move one page at a time through a bounded collection.",
    '<Pagination label="Results" page={page} pages={8} onChange={setPage} />',
    [
      label,
      ["page", "number", "Current page, starting at 1."],
      [
        "pages",
        "number",
        "Total pages. Render an empty state for zero results.",
      ],
      [
        "onChange",
        "(page: number) => void",
        "Load the requested page and update the current page.",
      ],
    ],
  ),
  entry(
    "Breadcrumbs",
    "Show the current location within a hierarchy.",
    '<Breadcrumbs items={[{label:"Home", href:"/"}]} current="Settings" />',
    [
      [
        "items",
        "{label, href}[]",
        "Ancestors from root to parent. Each URL must be unique.",
      ],
      ["current", "string", "Current page, rendered as plain text."],
      ["label", "string", "Navigation landmark name. Defaults to Breadcrumb."],
    ],
  ),
  entry(
    "Progress",
    "Communicate how much of a task is complete.",
    '<Progress label="Saving" value={75} />',
    [
      label,
      [
        "value",
        "number",
        "Clamped to the range. Omit for an unknown duration.",
      ],
      ["max", "number", "Positive total. Defaults to 100."],
    ],
    "Progress, Button",
  ),
  entry(
    "Skeleton",
    "Reserve space for content while it loads.",
    '<Skeleton shape="block" height={120} />',
    [
      ["lines", "number", "Number of placeholder lines."],
      ["animation", "shimmer | pulse | none", "Respects reduced motion."],
      [
        "shape",
        "line | block | circle",
        "Defaults to line. Circles use height for both dimensions.",
      ],
      [
        "width / height",
        "number | string",
        "Pixels or CSS lengths. Defaults to 100% by 1em.",
      ],
    ],
    "Skeleton, Avatar, Button",
  ),
  entry(
    "Avatar",
    "Identify people with a photo or automatically derived initials.",
    '<Avatar name="Sam Lee" size={48} />',
    [
      ["name", "string", "Accessible name and source of fallback initials."],
      ["src", "string", "Optional image URL. Failed images reveal initials."],
      ["size", "number", "Diameter in pixels. Defaults to 40."],
    ],
  ),
  entry(
    "Divider",
    "Separate groups of content with a rule or short label.",
    '<Divider label="or" />',
    [["label", "string", "Optional text in the centre of the rule."]],
    "Divider, Button",
  ),
  entry(
    "ButtonLink",
    "Give a destination the visual weight of a button.",
    '<ButtonLink href="#card" shape="pill" trailingIcon="\u2192">Explore cards</ButtonLink>',
    [
      ["href", "string", "Destination URL."],
      ["variant / size", "Button styles", "Same emphasis and size as Button."],
      ["shape / radius", "rounded | pill / CSS length", "Customise corners."],
      [
        "leadingIcon / trailingIcon",
        "ReactNode",
        "Decorative icons around the text.",
      ],
    ],
    "ButtonLink",
  ),
  entry(
    "Link",
    "Navigate within text.",
    '<Link href="#button">Browse button variants</Link>',
    [["href", "string", "Destination URL. Native anchor props are supported."]],
    "Link",
  ),
  entry(
    "ThemeSwitch",
    "Toggle a light or dark appearance.",
    '<ThemeSwitch theme={theme} onToggle={toggleTheme} label="Preview dark mode" />',
    [
      ["theme", "light | dark", "Current palette."],
      ["onToggle", "() => void", "Request the opposite palette."],
      ["label", "string", "Stable accessible name."],
    ],
    "ThemeSwitch",
  ),
  entry(
    "Tooltip",
    "Give a control a short hint on hover or keyboard focus.",
    '<Tooltip content="Keep a local copy" delay={250}><Button variant="secondary">Download copy</Button></Tooltip>',
    [
      ["children", "ReactElement", "Single focusable trigger."],
      ["content", "string", "Supplementary description."],
      ["delay", "number", "Hover delay in milliseconds, default 350."],
      ["placement", "Placement", "Preferred side, default top."],
    ],
    "Tooltip, Button",
  ),
  entry(
    "Popover",
    "Reveal extra detail on demand.",
    '<Popover label="Sharing details" trigger={<Button variant="secondary">Who can view?</Button>}><strong>Only invited members</strong><p>People need an invitation to open this workspace.</p><Link href="#link">View link options</Link></Popover>',
    [
      ["trigger", "ReactElement", "Button forwarding props and ref."],
      ["label", "string", "Accessible dialog name."],
      ["placement", "Placement", "Preferred side, default bottom."],
      ["children", "ReactNode", "Panel content and actions."],
    ],
    "Popover, Button, Link",
  ),
  entry(
    "Spinner",
    "Signal work of unknown duration.",
    '<Spinner label="Loading files" size="large" />',
    [
      ["label", "string", "Screen reader text."],
      ["size", "small | medium | large", "Defaults to medium."],
    ],
    "Spinner",
  ),
  entry(
    "Toast",
    "Confirm an action without interrupting the task.",
    '<Toast tone="positive" onDismiss={()=>set(false)}>Preferences saved</Toast>',
    [
      ["onDismiss", "() => void", "Remove the toast."],
      [
        "duration",
        "number",
        "Auto-dismiss after this many milliseconds. Zero keeps it visible.",
      ],
      ["dismissLabel", "string", "Accessible close button label."],
      [
        "tone",
        "neutral | positive | warning | negative",
        "Negative messages use alert semantics.",
      ],
    ],
    "Toast, Button",
  ),
  entry(
    "EmptyState",
    "Explain why a collection is empty.",
    '<EmptyState title="No saved items" action={<Button onClick={()=>set(true)}>Save first item</Button>}>Save an item to find it here later.</EmptyState>',
    [
      ["title", "string", "Short heading."],
      ["children", "ReactNode", "Optional explanation."],
      ["icon", "ReactNode", "Decorative artwork."],
      ["action", "ReactNode", "Optional next step."],
    ],
    "EmptyState, Button",
  ),
];
export const items = Object.entries(categories).flatMap(([category, names]) =>
  names.map((name) => ({
    ...catalogue.find((item) => item.name === name)!,
    category,
  })),
);
