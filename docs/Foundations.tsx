import { Switch, Progress, Button } from "../src";
import React, { useLayoutEffect, useRef, useState } from "react";

export const guides = [
  { id: "introduction", name: "Introduction" },
  { id: "colours", name: "Colours" },
  { id: "tokens", name: "Tokens" },
  { id: "motion", name: "Motion" },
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
      {guide.id === "motion" ? (
        <Motion />
      ) : guide.id === "introduction" ? (
        <>
          <p className="intro">
            My personal library of reusable React components for forms, feedback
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
                'import "@shafiul23/atoms/styles.css";\nimport { Button } from "@shafiul23/atoms";\n\n<Button>Save changes</Button>'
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
            Import <code>@shafiul23/atoms/styles.css</code> for all tokens or{" "}
            <code>@shafiul23/atoms/tokens.css</code> for{" "}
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

function Motion() {
  const [on, set] = useState(false);
  return (
    <>
      <p className="intro">
        Use motion to show what changed. Keep the next action available while a
        transition finishes.
      </p>
      <div className="frame">
        <div className="stage">
          <Switch
            label="Try a state change"
            checked={on}
            onChange={(e) => set(e.target.checked)}
          />
          <Progress label="Example progress" value={on ? 85 : 25} />
          <Button variant="secondary" onClick={() => set(!on)}>
            Replay transition
          </Button>
        </div>
      </div>
      <h2>Timing</h2>
      <p>
        <code>--sm-fast</code> · 130 ms for presses and hover feedback.
      </p>
      <p>
        <code>--sm-normal</code> · 190 ms for panel changes and dialog exits.
      </p>
      <p>
        <code>--sm-slow</code> · 260 ms for progress changes and expanding
        sections.
      </p>
      <h2>Reduced motion</h2>
      <p>
        Enable reduced motion in your device settings and try the example again.
        State changes remain visible without custom movement. Skeletons stay
        still. Native controls may follow browser preferences.
      </p>
      <h2>Apply the tokens</h2>
      <pre className="frame">
        <code>
          {
            "@media (prefers-reduced-motion: no-preference) {\n  .panel {\n    transition: opacity var(--sm-normal) var(--sm-ease);\n  }\n}"
          }
        </code>
      </pre>
    </>
  );
}
