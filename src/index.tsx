import { Dropdown, type DropdownProps } from "./Dropdown.js";
import {
  useId,
  useLayoutEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
type Tone = "neutral" | "positive" | "negative" | "warning";
type Content = { children: ReactNode };
type Appearance = {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  shape?: "rounded" | "pill";
  radius?: string | number;

  variant?: "primary" | "secondary" | "quiet";
  size?: "small" | "medium" | "large";

  fullWidth?: boolean;
};
export type ButtonProps = ComponentProps<"button"> &
  Appearance & { loading?: boolean };
function icon(node: ReactNode) {
  return node != null ? (
    <span className="sm-icon" aria-hidden>
      {node}
    </span>
  ) : null;
}
type Anchor = ComponentProps<"a"> & { href: string };
export function Link({ className = "", ...props }: Anchor) {
  return <a className={"sm-link " + className} {...props} />;
}
export function ButtonLink({
  className = "",
  leadingIcon,
  trailingIcon,
  shape,
  radius,
  style,
  variant = "primary",
  size = "medium",
  fullWidth,
  children,
  ...props
}: Anchor & Appearance) {
  return (
    <a
      {...props}
      className={"sm-btn " + className}
      style={{ borderRadius: radius, ...style }}
      data-shape={shape}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth || undefined}
    >
      {icon(leadingIcon)}
      {children}
      {icon(trailingIcon)}
    </a>
  );
}
export function Button({
  leadingIcon,
  trailingIcon,
  shape,
  radius,
  style,
  size = "medium",
  loading = false,
  fullWidth = false,
  disabled,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={"sm-btn " + className}
      style={{ borderRadius: radius, ...style }}
      data-shape={shape}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth || undefined}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"]}
    >
      {loading && <span aria-hidden className="sm-spinner" />}
      {!loading && icon(leadingIcon)}
      {children}
      {icon(trailingIcon)}
    </button>
  );
}
export function IconButton({
  label,
  children,
  ...props
}: ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button variant="quiet" {...props} aria-label={label}>
      <span aria-hidden>{children}</span>
    </Button>
  );
}
type Field = { label: string; hint?: string; error?: string };
function useField({
  id,
  label,
  hint,
  error,
  "aria-describedby": external,
}: Field & { id?: string; "aria-describedby"?: string }) {
  const auto = useId(),
    key = id ?? auto,
    help = key + "-help";
  return {
    attrs: {
      id: key,
      "aria-describedby":
        [external, error || hint ? help : null].filter(Boolean).join(" ") ||
        undefined,
      "aria-invalid": error ? true : undefined,
    },
    wrap: (input: ReactNode, placement?: string) => (
      <div className="sm-field" data-placement={placement}>
        <label htmlFor={key}>{label}</label>
        {input}
        {(error || hint) && (
          <small id={help} role={error ? "alert" : undefined}>
            {error || hint}
          </small>
        )}
      </div>
    ),
  };
}
export function TextField(props: Field & ComponentProps<"input">) {
  const field = useField(props),
    { label, hint, error, ...rest } = props;
  return field.wrap(<input {...rest} {...field.attrs} />);
}
export function Select(
  props: Field & { labelPlacement?: "inline" | "stacked" } & (
      ComponentProps<"select"> | DropdownProps
    ),
) {
  const field = useField(props);
  if ("options" in props) {
    const { labelPlacement, label, hint, error, ...rest } = props;
    return field.wrap(<Dropdown {...rest} {...field.attrs} />, labelPlacement);
  }
  const { labelPlacement, label, hint, error, ...rest } = props;
  return field.wrap(<select {...rest} {...field.attrs} />, labelPlacement);
}
type Choice = Omit<ComponentProps<"input">, "type" | "children"> & {
  label: string;
};
export function Checkbox({ label, ...props }: Choice) {
  return (
    <label className="sm-check">
      <input {...props} type="checkbox" />
      {label}
    </label>
  );
}
export function Switch(props: Choice) {
  return <Checkbox {...props} role="switch" />;
}
export function SegmentedControl({
  label,
  options,
  value,
  onChange,
  name,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
}) {
  const id = useId();
  return (
    <div role="radiogroup" aria-label={label} className="sm-segments">
      {options.map((item) => (
        <label key={item}>
          <input
            type="radio"
            name={name ?? id}
            checked={value === item}
            value={item}
            onChange={() => onChange(item)}
          />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
}
export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={"sm-card " + className} {...props} />;
}
export function CardHeader({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return <div className={"sm-card-header " + className} {...props} />;
}
export function CardBody({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={"sm-card-body " + className} {...props} />;
}
export function CardFooter({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return <div className={"sm-card-footer " + className} {...props} />;
}
export function Badge({
  indicator,
  leadingIcon,
  size = "medium",
  variant = "subtle",
  children,
  tone = "neutral",
}: Content & {
  tone?: Tone;
  indicator?: boolean;
  leadingIcon?: ReactNode;
  size?: "small" | "medium";
  variant?: "subtle" | "solid" | "outlined";
}) {
  return (
    <span
      className="sm-badge"
      data-tone={tone}
      data-size={size}
      data-variant={variant}
    >
      {indicator && <span className="sm-dot" aria-hidden />}
      {icon(leadingIcon)}
      {children}
    </span>
  );
}
export function Notice({
  children,
  tone = "neutral",
}: Content & { tone?: Tone }) {
  return (
    <div
      className="sm-notice"
      role={tone === "negative" ? "alert" : "status"}
      data-tone={tone}
    >
      {children}
    </div>
  );
}
export function Metric({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change?: number;
}) {
  return (
    <div className="sm-metric">
      <div>{label}</div>
      <strong>{value}</strong>{" "}
      {change !== undefined && (
        <Badge
          tone={change > 0 ? "positive" : change < 0 ? "negative" : "neutral"}
        >
          {change > 0 ? "+" : ""}
          {change}%
        </Badge>
      )}
    </div>
  );
}
export function DepthBar({
  fraction,
  side,
}: {
  fraction: number;
  side: "bid" | "ask";
}) {
  return (
    <div className="sm-depth" aria-hidden>
      <div
        data-side={side}
        style={{
          width:
            (Number.isFinite(fraction)
              ? Math.min(1, Math.max(0, fraction))
              : 0) *
              100 +
            "%",
        }}
      />
    </div>
  );
}
export function DataTable({
  caption,
  children,
}: Content & { caption: string }) {
  return (
    <div className="sm-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  );
}
export function Disclosure({ title, children }: Content & { title: string }) {
  return (
    <details className="sm-details">
      <summary>{title}</summary>
      {children}
    </details>
  );
}
export function Dialog({
  trigger,
  title,
  children,
}: Content & { trigger: string; title: string }) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>{trigger}</Button>
      <dialog ref={ref} className="sm-dialog" aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        {children}
        <Button variant="secondary" onClick={() => ref.current?.close()}>
          Close
        </Button>
      </dialog>
    </>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: Content & {
  open: boolean;
  onClose: () => void;
  title: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (!open) return;
    dialog.showModal();
    return () => dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="sm-dialog sm-modal"
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onClose();
      }}
    >
      <div className="sm-modal-heading">
        <h2 id={id}>{title}</h2>
        <IconButton label="Close" onClick={onClose}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M6 18 18 6" />
          </svg>
        </IconButton>
      </div>
      {children}
    </dialog>
  );
}
export * from "./Controls.js";

export type TextAreaProps = Field & ComponentProps<"textarea">;
export function TextArea(props: TextAreaProps) {
  const field = useField(props);
  const { label, hint, error, ...rest } = props;
  return field.wrap(<textarea rows={4} {...rest} {...field.attrs} />);
}

export * from "./Theme.js";
export * from "./Feedback.js";
export * from "./Overlays.js";
