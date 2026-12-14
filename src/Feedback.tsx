import { useRef, useEffect, useState, type ReactNode } from "react";
export function Spinner({
  size = "medium",
  label = "Loading",
}: {
  size?: "small" | "medium" | "large";
  label?: string;
}) {
  return (
    <span role="status" className="sm-loading" data-size={size}>
      <span aria-hidden className="sm-spinner" />
      <span className="sm-visually-hidden">{label}</span>
    </span>
  );
}
export function EmptyState({
  title,
  children,
  icon,
  action,
}: {
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="sm-empty">
      {icon && <span aria-hidden>{icon}</span>}
      <strong>{title}</strong>
      {children && <div>{children}</div>}
      {action}
    </div>
  );
}
export function Toast({
  children,
  onDismiss,
  duration = 0,
  tone = "neutral",
  dismissLabel = "Dismiss notification",
}: {
  children: ReactNode;
  onDismiss: () => void;
  duration?: number;
  tone?: "neutral" | "positive" | "negative" | "warning";
  dismissLabel?: string;
}) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const dismiss = useRef(onDismiss);
  useEffect(() => {
    dismiss.current = onDismiss;
  }, [onDismiss]);
  const remaining = useRef(duration);
  useEffect(() => {
    remaining.current = duration;
  }, [duration]);
  useEffect(() => {
    if (duration <= 0 || hover || focus) return;
    const start = performance.now();
    const timer = setTimeout(() => dismiss.current(), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= performance.now() - start;
    };
  }, [duration, hover, focus]);
  return (
    <div
      className="sm-toast sm-notice"
      data-tone={tone}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <div role={tone === "negative" ? "alert" : "status"}>{children}</div>
      <button type="button" aria-label={dismissLabel} onClick={onDismiss}>
        ×
      </button>
    </div>
  );
}
