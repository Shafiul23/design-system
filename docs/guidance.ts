export const categories = {
  Actions: ["Button", "IconButton", "ButtonLink"],
  Inputs: [
    "ThemeSwitch",
    "TextField",
    "TextArea",
    "Select",
    "Checkbox",
    "RadioGroup",
    "Switch",
    "Slider",
    "SegmentedControl",
  ],
  Navigation: ["Link", "Tabs", "Breadcrumbs", "Pagination"],
  Feedback: [
    "EmptyState",
    "Toast",
    "Spinner",
    "Popover",
    "Tooltip",
    "Notice",
    "Progress",
    "Skeleton",
    "Dialog",
    "Modal",
  ],
  "Data display": ["Avatar", "Badge", "DataTable", "Metric", "DepthBar"],
  Layout: ["Card", "Divider", "Disclosure"],
};
export const guidance: Record<string, string> = {
  EmptyState:
    "Give users a concrete next action and distinguish empty results from loading.",
  Toast:
    "Place the toast in your notification region. Keep important messages visible until dismissed. Timed messages pause on hover and focus.",
  Spinner: "Name the task and remove the status when work completes.",
  Popover:
    "Activate the trigger by touch, click or keyboard. Escape restores focus. Use a modal for blocking decisions.",
  Tooltip:
    "Use a focusable trigger that forwards its props and ref. Keep essential information visible. Press Escape to dismiss.",
  ThemeSwitch:
    "This preview keeps its own state. Connect theme and toggleTheme from useTheme in your app. Call initTheme with the same options before rendering.",
  Link: "Choose descriptive text that makes sense outside the surrounding paragraph.",
  ButtonLink:
    "Use an href for navigation. The browser retains its native open-in-new-tab behaviour.",
  Button:
    'Start with a verb. Give the primary action visual priority and use secondary styling for alternatives. Set type="submit" explicitly inside forms.',
  IconButton:
    "Name the action, for example “Delete note”. Use aria-pressed for toggles and keep the accessible name stable as the state changes.",
  TextField:
    "Keep the label visible. Use a hint for format requirements and a specific error that explains how to correct the value.",
  TextArea:
    "Use for multi-line replies. Leave vertical resizing available and explain any length limit before someone reaches it.",
  Select:
    "Prefer the native version for mobile forms. In the custom picker, use the arrow keys to move, Enter to commit and Escape to cancel.",
  Checkbox:
    "Use independent checkboxes when multiple choices can be true. For a single required choice, use RadioGroup.",
  RadioGroup:
    "Use for a short list of mutually exclusive answers. Tab enters the group and arrow keys change the selected answer. Keep disabled options understandable.",
  Switch:
    "Apply the setting immediately. Use a checkbox when the change takes effect after submitting a form. Space toggles the focused switch.",
  Slider:
    "Arrow keys move by one step. Home and End reach the limits. Pair with a numeric field when precise entry matters.",
  SegmentedControl:
    "Use for a small set of modes such as list and grid. Keep labels short. Choose Tabs when each choice reveals a separate content panel.",
  Tabs: "Left and Right wrap between tabs. Home and End jump to either edge. Tab enters the active panel. Panels stay mounted, so edits survive switching. Keep their content lightweight.",
  Pagination:
    "Reset to page one after filters change. Keep the controls in place and announce updated results when a new page loads.",
  Breadcrumbs:
    "Use stable parent links in hierarchy order. Keep the current page last and give each navigation region a distinct name.",
  Notice:
    "Explain what happened and what to do next. Reserve urgent announcements for problems that require immediate attention.",
  Progress:
    "Use a known total when available. Omit value for uncertain durations. Announce completion separately so assistive technology users hear the outcome.",
  Skeleton:
    "Match the final layout to minimise shifts. Mark the containing region aria-busy while fetching and provide a retry action if loading fails.",
  Dialog:
    "Use for a short message with a simple dismissal. Escape closes the dialog and restores focus to its trigger.",
  Modal:
    "Use for a controlled workflow. Keep validation errors inside the modal and close after a successful save. Test Escape and focus return.",
  Avatar:
    "Use a meaningful name and show text alongside the avatar when identity matters. Initials can be shared by multiple people.",
  Badge:
    "Keep labels short and state the status in words. Colour alone cannot communicate the difference between states.",
  DataTable:
    "Use a descriptive caption and header cells with scope. The scroll region is keyboard focusable for narrow screens.",
  Metric:
    "Include units and the comparison period in the label. Pair percentage changes with enough context to interpret them.",
  DepthBar:
    "Supply a fraction from zero to one. The bar is decorative, so always include the equivalent numeric value in text.",
  Card: "Use a heading to name the group. Put actions in real links or buttons so keyboard users can reach them.",
  Divider:
    "Separate related groups sparingly. Use headings for named sections and spacing for purely visual breathing room.",
  Disclosure:
    "Use for optional information. Enter or Space toggles the summary. Keep essential instructions and validation errors visible.",
};
