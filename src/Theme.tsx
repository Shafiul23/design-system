import { useEffect, useState } from "react";
export type Theme = "light" | "dark";
export type ThemeOptions = {
  storageKey?: string;
  defaultTheme?: Theme | "system";
  updateThemeColor?: boolean;
};

function read(key: string): Theme | null {
  try {
    const v = localStorage.getItem(key);
    if (v === "light" || v === "dark") return v;
  } catch {}
  return null;
}
function apply(theme: Theme, color: boolean) {
  const root = document.documentElement;
  if (root.dataset.theme !== theme) {
    root.classList.add("sm-changing-theme");
    try {
      root.dataset.theme = theme;
      void root.offsetWidth;
    } finally {
      root.classList.remove("sm-changing-theme");
    }
  }
  if (color)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#111111" : "#f7f5ed");
}
function resolve(fallback: Theme | "system") {
  return fallback === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
    : fallback;
}
export function initTheme({
  storageKey = "atoms-theme",
  defaultTheme = "system",
  updateThemeColor = true,
}: ThemeOptions = {}): Theme {
  if (typeof document === "undefined")
    return defaultTheme === "dark" ? "dark" : "light";
  const theme = read(storageKey) ?? resolve(defaultTheme);
  apply(theme, updateThemeColor);
  return theme;
}

export function useTheme({
  storageKey = "atoms-theme",
  defaultTheme = "system",
  updateThemeColor = true,
}: ThemeOptions = {}) {
  const [theme, render] = useState<Theme>(() =>
    typeof document === "undefined"
      ? defaultTheme === "dark"
        ? "dark"
        : "light"
      : (read(storageKey) ?? resolve(defaultTheme)),
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let preference = read(storageKey);
    function sync() {
      const next = preference ?? resolve(defaultTheme);
      apply(next, updateThemeColor);
      render(next);
    }
    function storage(e: StorageEvent) {
      if (e.key === null || e.key === storageKey) {
        preference = read(storageKey);
        sync();
      }
    }
    function local(e: Event) {
      const { key, value } = (
        e as CustomEvent<{ key: string; value: Theme | null }>
      ).detail;
      if (key === storageKey) {
        preference = value;
        sync();
      }
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", storage);
    window.addEventListener("atoms:theme", local);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", storage);
      window.removeEventListener("atoms:theme", local);
    };
  }, [storageKey, defaultTheme, updateThemeColor]);
  function setTheme(value: Theme | null) {
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {}
    window.dispatchEvent(
      new CustomEvent("atoms:theme", { detail: { key: storageKey, value } }),
    );
  }
  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    resetTheme: () => setTheme(null),
  };
}
export function ThemeSwitch({
  theme,
  onToggle,
  label = "Dark mode",
}: {
  theme: Theme;
  onToggle: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      className="sm-theme"
      role="switch"
      aria-label={label}
      aria-checked={theme === "dark"}
      onClick={onToggle}
    >
      <svg aria-hidden viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      <svg aria-hidden viewBox="0 0 24 24">
        <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
      </svg>
    </button>
  );
}

// Generate a synchronous head script without a dependency on React at runtime.
export function getThemeScript({
  storageKey = "atoms-theme",
  defaultTheme = "system",
  updateThemeColor = true,
}: ThemeOptions = {}) {
  const key = JSON.stringify(storageKey).replace(/</g, "\\u003c");
  const fallback =
    defaultTheme === "system"
      ? '(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")'
      : defaultTheme === "dark"
        ? '"dark"'
        : '"light"';
  return `(function(){var t;try{t=localStorage.getItem(${key})}catch(e){}if(t!=="light"&&t!=="dark")t=${fallback};document.documentElement.dataset.theme=t;${updateThemeColor ? 'var meta=document.querySelector(\'meta[name="theme-color"]\');if(meta)meta.content=t==="dark"?"#111111":"#f7f5ed";' : ""}})()`;
}
