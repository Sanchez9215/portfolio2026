import React, { useEffect, useRef, useState } from "react";
import styles from "./Dropdown.module.css";
import Icon from "./Icon";
import { Menu, MenuOption } from "./Menu";

export type DropdownSize = "small" | "medium" | "large";

export type DropdownOption<T extends string = string> = MenuOption<T>;

export type DropdownOpenDirection = "up" | "down";

export type DropdownProps<T extends string = string> = {
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  /** Fixed trigger text (action-menu mode, e.g. "Actions") instead of the selected option's label. */
  label?: string;
  size?: DropdownSize;
  disabled?: boolean;
  openDirection?: DropdownOpenDirection;
  className?: string;
  /** Caps the option panel height with scroll when there are many options. Additive; omit for the default unbounded panel. */
  maxMenuHeight?: number;
};

export function Dropdown<T extends string = string>({
  value,
  options,
  onChange,
  ariaLabel,
  label,
  size = "medium",
  disabled,
  openDirection = "up",
  className,
  maxMenuHeight,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={[styles.root, className].filter(Boolean).join(" ")}>
      <button
        type="button"
        className={[styles.trigger, size !== "medium" ? styles[size] : ""]
          .filter(Boolean)
          .join(" ")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{label ?? selected?.label ?? ""}</span>
        <Icon
          name="keyboard_arrow_down"
          color="var(--nexus-text-secondary)"
          className={[styles.chevron, open ? styles.chevronOpen : ""].filter(Boolean).join(" ")}
        />
      </button>
      {open && (
        <Menu
          className={[styles.panel, openDirection === "down" ? styles.panelDown : ""]
            .filter(Boolean)
            .join(" ")}
          options={options}
          value={value}
          ariaLabel={ariaLabel}
          maxHeight={maxMenuHeight}
          onSelect={(selected) => {
            onChange(selected);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

export default Dropdown;
