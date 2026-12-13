import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

export type DropdownProps = {
  options: readonly { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
};

export function Dropdown({
  id,
  value,
  options,
  onValueChange,
  disabled,
  name,
  ...aria
}: DropdownProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (open)
      document
        .getElementById(listId + "-" + activeIndex)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex, listId]);

  function expand(index = selectedIndex >= 0 ? selectedIndex : 0) {
    setActiveIndex(index);
    setOpen(true);
  }

  function select(index: number) {
    const option = options[index];
    if (option) onValueChange(option.value);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        if (!open) expand();
        else
          setActiveIndex(
            (index) => (index + direction + options.length) % options.length,
          );
        break;
      }
      case "Home":
        event.preventDefault();
        expand(0);
        break;
      case "End":
        event.preventDefault();
        expand(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) select(activeIndex);
        else expand();
        break;
      case "Escape":
        if (open) event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="sm-dropdown" onBlur={() => setOpen(false)}>
      {name && (
        <input type="hidden" name={name} value={value} disabled={disabled} />
      )}
      <button
        {...aria}
        id={id}
        disabled={disabled || !options.length}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        aria-activedescendant={open ? listId + "-" + activeIndex : undefined}
        onClick={() => (open ? setOpen(false) : expand())}
        onKeyDown={handleKeyDown}
      >
        {options[selectedIndex]?.label ?? "Select an option"}
        <svg aria-hidden viewBox="0 0 16 16" width="16" height="16">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-labelledby={id}
        inert={!open}
        onMouseDown={(event) => event.preventDefault()}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={listId + "-" + index}
            role="option"
            aria-selected={option.value === value}
            data-active={index === activeIndex}
            onMouseMove={() => setActiveIndex(index)}
            onClick={() => select(index)}
          >
            {option.label}
            {option.value === value && (
              <svg aria-hidden viewBox="0 0 16 16" width="16" height="16">
                <path d="m3 8 3 3 7-7" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
