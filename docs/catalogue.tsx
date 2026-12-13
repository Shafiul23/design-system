/// <reference types="vite/client" />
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
      ' } from "@shafiul/ui";\nimport "@shafiul/ui/styles.css";\n\nexport function ' +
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
export const items = [
  entry(
    "Button",
    "Triggers an action or event when clicked or activated with the keyboard.",
    "<Button onClick={handleSave}>Save changes</Button>",
    [
      [
        "variant",
        "primary | secondary | quiet",
        "Sets the visual emphasis. Defaults to primary.",
      ],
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
    "Card, Button",
  ),
  entry(
    "Badge",
    "Summarises a status in a few words. Connect to see the status change.",
    '<Badge tone="positive">Online</Badge>',
    tone,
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
];
