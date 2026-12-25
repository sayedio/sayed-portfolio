"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HiOutlineCheck, HiOutlineChevronDown } from "react-icons/hi2";

export type SelectSize = "sm" | "md";

interface SelectOption<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  value: T;
  onChange: (next: T) => void;
  options: SelectOption<T>[];
  size?: SelectSize;
  ariaLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
  prefix?: string;
}

/**
 * Custom accessible dropdown for toolbars (sort, filters, etc.).
 * Uses explicit layout styles so trigger and menu align identically on all viewports.
 */
export function Select<T extends string>({
  value,
  onChange,
  options,
  size = "md",
  ariaLabel,
  placeholder,
  disabled = false,
  className = "",
  id: idOverride,
  prefix,
}: SelectProps<T>) {
  const autoId = useId();
  const id = idOverride ?? autoId;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeOption = options.find((o) => o.value === value);
  const heightCls = size === "sm" ? "h-9" : "h-[42px]";

  return (
    <div
      ref={rootRef}
      className={`relative inline-flex shrink-0 ${heightCls} min-w-[170px] ${
        disabled ? "opacity-50 pointer-events-none" : ""
      } ${className}`.trim()}
    >
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center justify-between gap-2.5 w-full h-full px-3.5 rounded-lg border text-[13.5px] font-medium whitespace-nowrap cursor-pointer outline-none transition-colors ${
          open
            ? "border-[var(--color-primary)] bg-[var(--color-surface-container)] ring-2 ring-[var(--color-primary)]/20"
            : "border-[var(--color-outline-variant)] bg-[var(--color-surface-container)]/60 hover:border-[var(--color-primary)]/45"
        } text-[var(--color-on-surface)]`}
      >
        <span className="inline-flex items-center gap-1.5 truncate">
          {prefix ? (
            <span className="text-xs tracking-wider text-[var(--color-on-surface-variant)]">
              {prefix}
            </span>
          ) : null}
          <span className="truncate">
            {activeOption?.label ?? placeholder ?? "Select"}
          </span>
        </span>
        <HiOutlineChevronDown
          className={`text-sm text-[var(--color-on-surface-variant)] shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-[calc(100%+6px)] min-w-full w-max z-50 m-0 p-1.5 list-none rounded-xl border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
        >
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 w-full px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap text-left cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)] font-semibold"
                      : "text-[var(--color-on-surface-variant)] hover:bg-white/[0.06] hover:text-[var(--color-on-surface)]"
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected ? (
                    <HiOutlineCheck className="text-sm text-[var(--color-primary)] shrink-0" />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
