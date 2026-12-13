import React, { useLayoutEffect, useRef, useState } from "react";

export const guides = [
  { id: "introduction", name: "Introduction" },
  { id: "colours", name: "Colours" },
  { id: "tokens", name: "Tokens" },
];
const groups = [
  [
    "Surfaces",
    "background",
    "surface",
    "surface-table",
    "surface-raised",
    "surface-hover",
  ],
  ["Text and borders", "primary", "secondary", "muted", "divider", "control"],
  [
    "Brand and focus",
    "accent",
    "accent-text",
    "on-accent",
    "accent-hover",
    "accent-pressed",
    "accent-subtle",
    "focus-ring",
  ],
  [
    "Status",
    "positive",
    "positive-subtle",
    "negative",
    "negative-subtle",
    "warning",
    "heartbeat",
  ],
];
const basics = ["radius", "space", "font", "mono"];
export function Foundations({
  guide,
  theme,
}: {
  guide: (typeof guides)[number];
  theme: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    const style = getComputedStyle(root.current!);
    const keys = [...groups.flatMap((group) => group.slice(1)), ...basics];
    setValues(
      Object.fromEntries(
        keys.map((key) => [key, style.getPropertyValue("--sm-" + key).trim()]),
      ),
    );
  }, [theme]);
  return (
    <section ref={root} className="guide" id={guide.id}>
      <h1>{guide.name}</h1>
      {guide.id === "introduction" ? (
        <>
          <p className="intro">
            Shafiul UI is a collection of React components for forms, feedback
            and data display.
          </p>
          <h2>Start with a component</h2>
          <p>
            Choose a component in the sidebar or press Ctrl or ⌘ + K to search.
            Try the preview, then open Code to copy the full React example.
          </p>
          <h2>Use the library</h2>
          <p>
            Run <code>npm pack</code> in the library and install the resulting
            tarball in your React 19 project. Import the stylesheet once at the
            app entry point.
          </p>
          <pre className="frame">
            <code>
              {
                'import "@shafiul/ui/styles.css";\nimport { Button } from "@shafiul/ui";\n\n<Button>Save changes</Button>'
              }
            </code>
          </pre>
          <h2>Explore the foundations</h2>
          <p>
            Compare the <a href="#colours">colours</a> in both themes or use{" "}
            <a href="#tokens">tokens</a> to style your own components.
          </p>
        </>
      ) : guide.id === "colours" ? (
        <>
          <p className="intro">
            These values reflect the {theme} theme. Switch themes to compare the
            same colour roles.
          </p>
          {groups.map(([title, ...keys]) => (
            <React.Fragment key={title}>
              <h2>{title}</h2>
              <div className="palette">
                {keys.map((key) => (
                  <div key={key} className="swatch">
                    <div style={{ backgroundColor: "var(--sm-" + key + ")" }} />
                    <code>--sm-{key}</code>
                    <span>{values[key]}</span>
                  </div>
                ))}
              </div>
            </React.Fragment>
          ))}
        </>
      ) : (
        <>
          <p className="intro">
            Design tokens are CSS variables shared across components. Use the
            variable name to follow theme changes automatically.
          </p>
          <h2>Spacing, shape and type</h2>
          {basics.map((key) => (
            <div key={key} className="tokenRow">
              <code>--sm-{key}</code>
              <span>{values[key]}</span>
            </div>
          ))}
          <h2>Apply tokens</h2>
          <p>
            Import <code>@shafiul/ui/styles.css</code> for all tokens or{" "}
            <code>@shafiul/ui/tokens.css</code> for{" "}
            <a href="#colours">colours</a> alone. Set{" "}
            <code>data-theme="light"</code> or <code>data-theme="dark"</code> on
            a parent element.
          </p>
          <pre className="frame">
            <code>
              {
                ".panel {\n  padding: var(--sm-space);\n  border-radius: var(--sm-radius);\n  background: var(--sm-surface);\n  color: var(--sm-primary);\n}"
              }
            </code>
          </pre>
        </>
      )}
    </section>
  );
}
