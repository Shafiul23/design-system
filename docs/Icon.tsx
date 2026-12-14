import React from "react";
const paths: Record<string, string> = {
  "button-link": "M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3M7 12h10m-4-4 4 4-4 4",
  "theme-switch": "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18ZM12 3v18M12 7h7M12 12h9M12 17h7",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  "empty-state": "M2 13l4-8h12l4 8v6H2ZM2 13h6l2 3h4l2-3h6",
  toast: "M4 7h16q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M5 13l2 2 3-4m3 2h6M7 3h10",
  spinner: "M12 3a9 9 0 1 1-9 9M4 8l.5-1M7 4.5l1-.5",
  popover: "M3 3h18v12h-6l-3 3-3-3H3ZM7 7h10M7 11h6M9 22h6",
  tooltip: "M5 3h14q3 0 3 3v7q0 3-3 3h-4l-3 4-3-4H5q-3 0-3-3V6q0-3 3-3M12 7v.1M12 10v3",
  button:
    "M10 17H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5m-10-2 3 10 2-4 4-2Z",
  "icon-button":
    "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M12 8v8m-4-4h8",
  "text-field": "M9 3h6m-3 0v18m-3 0h6M8 7H3v10h5m8-10h5v10h-5",
  select: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 12h4m4-1 2 2 2-2",
  checkbox: "M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3M8 12l3 3 5-6",
  switch: "M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6M16 10a2 2 0 1 0 .01 0",
  "segmented-control":
    "M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3M9 5v14m6-14v14",
  card: "M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3M2 10h20",
  badge: "M3 3h9l10 10-9 9L3 12ZM8 8h.1",
  notice: "M12 2a10 10 0 1 0 .01 0M12 11v5m0-9v.2",
  metric: "M2 18l7-7 4 4 9-10m-7 0h7v7",
  "depth-bar": "M3 6h18M3 12h13M3 18h7",
  "data-table": "M3 4h18v16H3ZM3 10h18M3 15h18M10 10v10",
  disclosure: "M4 5h16M4 12h8m3-1 3 3 3-3M4 19h16",
  modal: "M2 4h20v16H2ZM6 8h12v8H6Z",
  dialog: "M3 4h18v16H3ZM14 8l4 4m0-4-4 4",
  search: "M10 3a7 7 0 1 0 .01 0M15 15l6 6",
  introduction: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  colours:
    "M12 2a10 10 0 1 0 0 20c5 0-2-7 4-7h2c7 0 4-13-6-13ZM7 10h.4M11 6.5h.4M16 8h.4M6 15h.4",
  tokens: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  sun: "M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  sidebar: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M9 3v18",
  right: "m9 6 6 6-6 6",
  Preview: "M2 12Q12-4 22 12 12 28 2 12ZM12 9a3 3 0 1 0 .01 0",
  Code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  reset: "M3 10a9 9 0 1 1 2 8M3 4v6h6",
  copy: "M9 9h12v12H9ZM15 6V3H3v12h3",
  avatar:
    "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 18q6-8 12 0",
  "radio-group":
    "M3 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M3 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0M13 7h8m-8 10h8M6 7h.1",
  "text-area": "M3 4h18v16H3zM7 9h10M7 13h5m4 4 2-2",
  slider: "M2 12h10m6 0h4m-10 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  progress: "M2 9h20v6H2zM5 12h8",
  skeleton: "M3 4h18v8H3zM3 16h18M3 20h10",
  tabs: "M2 8h20v12H2zM2 8V4h7v4m4-3h7",
  breadcrumbs: "M2 12h4m3-4 4 4-4 4m8-4h5",
  pagination: "m6 8-4 4 4 4m12-8 4 4-4 4M11 9l2-1v8",
  divider: "M2 12h20M7 6h10M7 18h10",
  motion: "M3 7h8M2 12h5M4 17h7M10 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0",
  done: "m4 12 5 5L20 6",
  close: "M6 6l12 12M6 18 18 6",
};
export function Icon({ name }: { name: string }) {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
