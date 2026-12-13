import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Dashboard } from "./Dashboard";
import { items } from "./catalogue";
import { Icon } from "./Icon";
import "../src/styles.css";
import "./site.css";
import "./dashboard.css";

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
function Section({ item }: { item: (typeof items)[number] }) {
  const { id, name, description, Demo, props, code, usage } = item;
  const [mode, set] = useState("Preview");
  const [key, reset] = useState(0);
  const snippet = "import { " + name + ' } from "@shafiul/ui";\n\n' + usage;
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
      <h2>Usage</h2>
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
function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [open, toggle] = useState(() => !mobile());
  const [query, filter] = useState("");
  const [dashboard, show] = useState(location.hash === "#dashboard");
  const [active, select] = useState(items[0]);
  const search = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const links = items.filter((i) =>
    i.name.toLowerCase().includes(query.toLowerCase().replace(/[\s-]/g, "")),
  );
  function navigate() {
    const id = location.hash.slice(1);
    show(id === "dashboard");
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
    const resize = () => toggle(!breakpoint.matches);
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
    if (dashboard) return;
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
  }, [dashboard]);
  useEffect(() => {
    document
      .querySelector("aside a[aria-current]")
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open, dashboard]);
  function follow(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.currentTarget.hash === location.hash) navigate();
    filter("");
  }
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
          Shafiul UI <small>v0.1.0</small>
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
          {dashboard ? "Examples" : "Components"}
          <Icon name="right" />
          <strong>{dashboard ? "Dashboard" : active.name}</strong>
        </div>
        <div className="theme">
          {["light", "dark"].map((t) => (
            <button
              key={t}
              title={t + " mode"}
              aria-label={t + " mode"}
              aria-pressed={theme === t}
              onClick={() => {
                setTheme(t);
                localStorage.setItem("theme", t);
              }}
            >
              <Icon name={t === "dark" ? "moon" : "sun"} />
            </button>
          ))}
        </div>
      </header>
      {open && (
        <>
          <div className="shade" onClick={() => toggle(false)} />
          <aside>
            <div className="search">
              <Icon name="search" />
              <input
                aria-label="Search components"
                placeholder="Search..."
                ref={search}
                value={query}
                onChange={(e) => filter(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && links.length)
                    document.querySelector<HTMLAnchorElement>("nav a")?.click();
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
            <div className="caption">
              Components <span>{links.length}</span>
            </div>
            <nav aria-label="Components">
              {links.map((i) => (
                <a
                  key={i.id}
                  href={"#" + i.id}
                  onClick={follow}
                  aria-current={
                    !dashboard && active === i ? "location" : undefined
                  }
                >
                  <Icon name={i.id} />
                  {i.name}
                </a>
              ))}
              {!links.length && <p>No components found</p>}
            </nav>
            <a
              className="example"
              href="#dashboard"
              aria-current={dashboard ? "page" : undefined}
              onClick={follow}
            >
              <Icon name="dashboard" />
              Dashboard example
            </a>
          </aside>
        </>
      )}
      <main inert={open && mobile()}>
        {dashboard ? (
          <Dashboard />
        ) : (
          items.map((item) => <Section key={item.id} item={item} />)
        )}
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
