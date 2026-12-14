import { useId, useRef, type ReactNode } from "react";

export type ProgressProps = { label: string; value?: number; max?: number };
export function Progress({ label, value, max = 100 }: ProgressProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const amount =
    value !== undefined && Number.isFinite(value)
      ? Math.min(limit, Math.max(0, value))
      : undefined;
  return (
    <label className="sm-progress">
      <span>{label}</span>
      <span aria-hidden>
        {amount === undefined ? "…" : Math.round((amount / limit) * 100) + "%"}
      </span>
      <progress max={limit} value={amount} />
      <span className="sm-track" aria-hidden>
        <span
          style={{
            transform:
              amount === undefined
                ? undefined
                : "scaleX(" + amount / limit + ")",
          }}
        />
      </span>
    </label>
  );
}

export type TabsProps = {
  label: string;
  items: readonly { id: string; label: string; content: ReactNode }[];
  value: string;
  onChange: (id: string) => void;
};
export function Tabs({ label, items, value, onChange }: TabsProps) {
  const prefix = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items.findIndex((item) => item.id === value);
  if (!items.length) return null;
  const active = Math.max(0, current);
  return (
    <div className="sm-tabs">
      <div role="tablist" aria-label={label}>
        {items.map((item, i) => (
          <button
            type="button"
            key={item.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            id={prefix + "-tab-" + i}
            aria-controls={prefix + "-panel-" + i}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => {
              const last = items.length - 1;
              const next = (
                {
                  ArrowLeft: i === 0 ? last : i - 1,
                  ArrowRight: i === last ? 0 : i + 1,
                  Home: 0,
                  End: last,
                } as Record<string, number>
              )[event.key];
              if (typeof next !== "number") return;
              event.preventDefault();
              refs.current[next]?.focus();
              onChange(items[next].id);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          tabIndex={0}
          hidden={i !== active}
          id={prefix + "-panel-" + i}
          aria-labelledby={prefix + "-tab-" + i}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export type PaginationProps = {
  label: string;
  page: number;
  pages: number;
  onChange: (page: number) => void;
};
export function Pagination({ label, page, pages, onChange }: PaginationProps) {
  const count = Number.isFinite(pages) ? Math.max(1, Math.floor(pages)) : 1;
  const current = Number.isFinite(page)
    ? Math.min(count, Math.max(1, Math.floor(page)))
    : 1;
  return (
    <nav aria-label={label} className="sm-pagination">
      <button
        type="button"
        disabled={current === 1}
        aria-label="Previous page"
        onClick={() => onChange(current - 1)}
      >
        ‹
      </button>
      <span aria-live="polite">
        {current} / {count}
      </span>
      <button
        type="button"
        disabled={current === count}
        aria-label="Next page"
        onClick={() => onChange(current + 1)}
      >
        ›
      </button>
    </nav>
  );
}

export type RadioGroupProps = {
  label: string;
  name?: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
};
export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  disabled,
  required,
}: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset className="sm-radios" disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="sm-check">
          <input
            type="radio"
            name={name ?? id}
            value={option.value}
            disabled={option.disabled}
            required={required}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (value: number) => string;
  disabled?: boolean;
  name?: string;
};
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format,
  disabled,
  name,
}: SliderProps) {
  const id = useId();
  return (
    <div className="sm-slider">
      <label htmlFor={id}>{label}</label>
      <span aria-hidden>{format?.(value) ?? value}</span>
      <input
        id={id}
        name={name}
        type="range"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={value}
        aria-valuetext={format?.(value)}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

export type BreadcrumbsProps = {
  label?: string;
  items: readonly { label: string; href: string }[];
  current: string;
};
export function Breadcrumbs({
  label = "Breadcrumb",
  items,
  current,
}: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className="sm-crumbs">
      <ol>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
            <span aria-hidden>／</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  lines?: number;
  animation?: "shimmer" | "pulse" | "none";
  shape?: "circle" | "line" | "block";
};
export function Skeleton({
  width = "100%",
  height = "1em",
  shape = "line",
  lines = 1,
  animation = "shimmer",
}: SkeletonProps) {
  if (shape === "line" && Number.isFinite(lines) && lines >= 2)
    return (
      <span aria-hidden className="sm-lines" style={{ width }}>
        {Array.from({ length: Math.floor(lines) }, (_, i) => (
          <Skeleton
            key={i}
            height={height}
            animation={animation}
            width={i === Math.floor(lines) - 1 ? "68%" : "100%"}
          />
        ))}
      </span>
    );
  return (
    <span
      aria-hidden
      className="sm-skeleton"
      data-animation={animation}
      data-shape={shape}
      style={{ width: shape === "circle" ? height : width, height }}
    />
  );
}

export type AvatarProps = { name: string; src?: string; size?: number };
export function Avatar({ name, src, size = 40 }: AvatarProps) {
  const words = name.trim().split(/\s+/);
  const initials =
    (Array.from(words[0])[0] ?? "") +
    (words.length > 1 ? Array.from(words[words.length - 1])[0] : "");
  return (
    <span
      role="img"
      aria-label={name}
      className="sm-avatar"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials.toUpperCase()}
      {src && (
        <img
          key={src}
          alt=""
          src={src}
          onError={(e) => {
            e.currentTarget.hidden = true;
          }}
        />
      )}
    </span>
  );
}

export type DividerProps = { label?: string };
export function Divider({ label }: DividerProps) {
  return label ? (
    <div role="separator" aria-label={label} className="sm-divider">
      {label}
    </div>
  ) : (
    <hr className="sm-divider" />
  );
}
