import { version } from "../package.json";
import {
  useTheme,
  ThemeSwitch,
  Toast,
  initTheme,
  Button,
  TextField,
  Select,
  Switch,
} from "../src";
import { guidance, categories } from "./guidance";
import React, { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Foundations, guides } from "./Foundations";
import { items } from "./catalogue";
import { Icon } from "./Icon";
import "../src/styles.css";
import "./site.css";

function Copy({ text }: { text: string }) {
  const [status, set] = useState("");
  return (
    <button
      title={status || "Copy code"}
      aria-label={status || "Copy code"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set("Copied");
        } catch {
          set("Copy failed");
        }
        setTimeout(() => set(""), 1800);
      }}
    >
      {status || <Icon name="copy" />}
    </button>
  );
}
function Code({ text }: { text: string }) {
  return (
    <pre tabIndex={0}>
      <code>
        {text
          .split(
            /("[^"]*"|\b(?:import|from|export|function|return|const)\b|\b[A-Z]\w*|\b\w+(?==)|[<>/])/g,
          )
          .map((word, i) =>
            i % 2 ? (
              <span
                key={i}
                className={
                  word.startsWith('"')
                    ? "string"
                    : /^[A-Z]/.test(word)
                      ? "component"
                      : /^(import|from|export|function|return|const)$/.test(
                            word,
                          )
                        ? "keyword"
                        : "attr"
                }
              >
                {word}
              </span>
            ) : (
              word
            ),
          )}
      </code>
    </pre>
  );
}
function ButtonPlayground() {
  const [variant, setVariant] = useState<"primary" | "secondary" | "quiet">(
    "primary",
  );
  const [size, setSize] = useState<"small" | "medium" | "large">("medium");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [wide, setWide] = useState(false);
  const [label, setLabel] = useState("Save changes");
  const text = label.trim() || "Save changes";
  const jsx =
    '<Button variant="' +
    variant +
    '" size="' +
    size +
    '"' +
    (wide ? " fullWidth" : "") +
    (loading ? " loading" : "") +
    (disabled ? " disabled" : "") +
    ">{" +
    JSON.stringify(text) +
    "}</Button>";
  return (
    <details className="playground">
      <summary>Button playground</summary>
      <div className="play-controls">
        <TextField
          label="Button label"
          maxLength={36}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <Select
          label="Variant"
          value={variant}
          onChange={(e) => setVariant(e.target.value as typeof variant)}
        >
          {["primary", "secondary", "quiet"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
        <Select
          label="Size"
          value={size}
          onChange={(e) => setSize(e.target.value as typeof size)}
        >
          {["small", "medium", "large"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
      </div>
      <div className="play-options">
        <Switch
          label="Full width"
          checked={wide}
          onChange={(e) => setWide(e.target.checked)}
        />
        <Switch
          label="Loading"
          checked={loading}
          onChange={(e) => setLoading(e.target.checked)}
        />
        <Switch
          label="Disabled"
          checked={disabled}
          onChange={(e) => setDisabled(e.target.checked)}
        />
      </div>
      <div className="stage">
        <Button
          size={size}
          variant={variant}
          fullWidth={wide}
          disabled={disabled}
          loading={loading}
        >
          {text}
        </Button>
      </div>
      <div className="frame snippet">
        <Copy text={jsx} />
        <Code text={jsx} />
      </div>
    </details>
  );
}

function Section({ item }: { item: (typeof items)[number] }) {
  const { id, name, description, Demo, props, code, usage } = item;
  const [mode, set] = useState("Preview");
  const [key, reset] = useState(0);
  const snippet =
    "import { " + name + ' } from "@shafiul23/atoms";\n\n' + usage;
  return (
    <section id={id} aria-label={name}>
      <h1>{name}</h1>
      <p className="intro">{description}</p>
      <div className="frame">
        <div className="toolbar">
          {["Preview", "Code"].map((m) => (
            <button key={m} aria-pressed={mode === m} onClick={() => set(m)}>
              <Icon name={m} />
              {m}
            </button>
          ))}
          <div className="actions">
            <button
              title="Reset preview"
              aria-label="Reset preview"
              onClick={() => {
                reset(key + 1);
                set("Preview");
              }}
            >
              <Icon name="reset" />
            </button>
            <Copy text={code} />
          </div>
        </div>
        <div className="stage" hidden={mode !== "Preview"}>
          <Demo key={key} />
        </div>
        {mode === "Code" && <Code text={code} />}
      </div>
      {id === "button" && <ButtonPlayground key={key} />}
      <h2>Usage</h2>
      <p className="usage-note">{guidance[name]}</p>
      <div className="frame snippet">
        <Copy text={snippet} />
        <Code text={snippet} />
      </div>
      <h2>Props</h2>
      <table className="props">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map(([prop, type, note]) => (
            <tr key={prop}>
              <td>
                <code>{prop}</code>
              </td>
              <td>
                <code>{type}</code>
              </td>
              <td>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const mobile = () => matchMedia("(max-width:760px)").matches;
const appearance = { storageKey: "theme", defaultTheme: "dark" } as const;
initTheme(appearance);
function App() {
  const { theme, toggleTheme } = useTheme(appearance);
  const [isMobile, setIsMobile] = useState(mobile);
  const [open, toggle] = useState(!isMobile);
  const [query, filter] = useState("");
  const [guide, show] = useState(() =>
    guides.find((g) => g.id === location.hash.slice(1)),
  );

  function switchTheme() {
    const apply = () => {
      const root = document.documentElement;
      root.classList.add("applying-theme");
      try {
        flushSync(toggleTheme);
        // Resolve inherited colours before restoring component transitions.
        void root.offsetWidth;
      } finally {
        root.classList.remove("applying-theme");
      }
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }
  const matches = (i: { name: string }) =>
    i.name
      .toLowerCase()
      .replace(/[\s-]/g, "")
      .includes(query.toLowerCase().replace(/[\s-]/g, ""));
  const pages = guides.filter(matches);
  const [active, select] = useState(items[0]);
  const search = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const links = items.filter(matches);
  function navigate() {
    const id = location.hash.slice(1);
    show(guides.find((g) => g.id === id));
    if (mobile()) toggle(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.defaultPrevented || document.querySelector("dialog[open]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle(true);
        requestAnimationFrame(() => search.current?.select());
      }
      if (e.key === "Escape" && search.current) {
        if (search.current?.value) filter("");
        else if (mobile()) {
          toggle(false);
          menu.current?.focus();
        }
      }
    }
    const breakpoint = matchMedia("(max-width:760px)");
    const resize = () => {
      setIsMobile(breakpoint.matches);
      toggle(!breakpoint.matches);
    };
    breakpoint.addEventListener("change", resize);
    navigate();
    window.addEventListener("hashchange", navigate);
    window.addEventListener("keydown", shortcut);
    return () => {
      breakpoint.removeEventListener("change", resize);
      window.removeEventListener("hashchange", navigate);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  useEffect(() => {
    if (guide) return;
    function track() {
      const current = items
        .filter(
          (i) =>
            (document.getElementById(i.id)?.getBoundingClientRect().top ??
              Infinity) < 160,
        )
        .at(-1);
      select(current || items[0]);
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, [guide]);
  useEffect(() => {
    document
      .querySelector("aside a[aria-current]")
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open, guide]);
  function follow(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.currentTarget.hash === location.hash) navigate();
    filter("");
  }
  const [feedback, setFeedback] = useState<{ label: string; id: number }>();
  function previewLink(event: React.MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[href]");
    if (!link) return;
    event.preventDefault();
    setFeedback({ label: link.textContent?.trim() || "Link", id: event.timeStamp });
  }

  const themeSwitch = <ThemeSwitch theme={theme} onToggle={switchTheme} />;
  return (
    <div className="site" data-theme={theme} data-open={open}>
      <header>
        <a className="brand" href="#button" onClick={follow}>
          <svg
            aria-hidden
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="currentColor"
          >
            <path d="M1 8 15 1l14 7-14 7zM1 15l4-2 10 5 10-5 4 2-14 7zM1 22l4-2 10 5 10-5 4 2-14 7z" />
          </svg>
          shafiul.atoms <small>v{version}</small>
        </a>
        <button
          ref={menu}
          aria-label="Toggle sidebar"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          <Icon name="sidebar" />
        </button>
        <div className="crumb">
          {guide ? "Foundations" : "Components"}
          <Icon name="right" />
          <strong>{guide?.name ?? active.name}</strong>
        </div>
        {!isMobile && themeSwitch}
      </header>
      {open && (
        <>
          <div className="shade" onClick={() => toggle(false)} />
          <aside>
            <div className="search">
              <Icon name="search" />
              <input
                aria-label="Search documentation"
                placeholder="Search..."
                ref={search}
                value={query}
                onChange={(e) => filter(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    const results =
                      document.querySelectorAll<HTMLAnchorElement>(
                        "aside nav a",
                      );
                    results[
                      e.key === "ArrowDown" ? 0 : results.length - 1
                    ]?.focus();
                  }
                  if (e.key === "Enter")
                    document
                      .querySelector<HTMLAnchorElement>("aside nav a")
                      ?.click();
                }}
              />
              {query ? (
                <button aria-label="Clear search" onClick={() => filter("")}>
                  <Icon name="close" />
                </button>
              ) : (
                <kbd>⌘ K</kbd>
              )}
            </div>
            <nav
              aria-label="Documentation"
              onKeyDown={(e) => {
                if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
                const links = Array.from(e.currentTarget.querySelectorAll("a"));
                const index = links.indexOf(
                  document.activeElement as HTMLAnchorElement,
                );
                e.preventDefault();
                const next = links[index + (e.key === "ArrowDown" ? 1 : -1)];
                if (next) next.focus();
                else search.current?.focus();
              }}
            >
              {pages.length > 0 && (
                <>
                  <div className="caption">Foundations</div>
                  {pages.map((g) => (
                    <a
                      key={g.id}
                      href={"#" + g.id}
                      onClick={follow}
                      aria-current={guide === g ? "page" : undefined}
                    >
                      <Icon name={g.id} />
                      {g.name}
                    </a>
                  ))}
                </>
              )}
              {Object.keys(categories).map((category) => {
                const group = links.filter(
                  (item) => item.category === category,
                );
                if (!group.length) return null;
                return (
                  <React.Fragment key={category}>
                    <div className="caption">
                      {category} <span>{group.length}</span>
                    </div>
                    {group.map((i) => (
                      <a
                        key={i.id}
                        href={"#" + i.id}
                        onClick={follow}
                        aria-current={
                          !guide && active === i ? "location" : undefined
                        }
                      >
                        <Icon name={i.id} />
                        {i.name}
                      </a>
                    ))}
                  </React.Fragment>
                );
              })}
              {!links.length && !pages.length && <p>No results found</p>}
            </nav>
            {isMobile && (
              <div className="appearance">
                Appearance
                {themeSwitch}
              </div>
            )}
          </aside>
        </>
      )}
      <main
        inert={open && isMobile}
        onClick={guide ? undefined : previewLink}
        onAuxClick={guide ? undefined : previewLink}
      >
        {guide ? (
          <Foundations guide={guide} theme={theme} />
        ) : (
          items.map((item) => <Section key={item.id} item={item} />)
        )}
        {!guide && feedback && (
          <div className="preview-feedback">
            <Toast key={feedback.id} duration={3000} onDismiss={() => setFeedback(undefined)}>
              Preview only. “{feedback.label}” won’t open a new page.
            </Toast>
          </div>
        )}
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
