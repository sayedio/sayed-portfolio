"use client";

import { forwardRef, useId, type ChangeEvent, type Ref } from "react";
import { HiOutlineChevronDown } from "react-icons/hi2";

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
  /** Optional id override. */
  id?: string;
  /** Optional leading label, e.g. "Sort:". */
  prefix?: string;
}

function SelectInner<T extends string>(
  {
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
  }: SelectProps<T>,
  forwardedRef: Ref<HTMLSelectElement>,
) {
  const autoId = useId();
  const id = idOverride ?? autoId;
  const sizeClass = size === "sm" ? "ui-select--sm" : "ui-select--md";

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as T;
    onChange(next);
  };

  return (
    <div
      className={`ui-select ${sizeClass} ${className}`.trim()}
      data-disabled={disabled || undefined}
    >
      {prefix ? <span className="ui-select-prefix">{prefix}</span> : null}
      <select
        ref={forwardedRef}
        id={id}
        className="ui-select-native"
        value={value}
        onChange={handleChange}
        aria-label={ariaLabel}
        disabled={disabled}
      >
        {placeholder ? (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        ) : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <span className="ui-select-chevron" aria-hidden>
        <HiOutlineChevronDown />
      </span>
    </div>
  );
}

/**
 * Universal, styled native `<select>` for toolbars (sort dropdown, language
 * picker, etc.). Square with slight rounding, primary focus ring, chevron
 * indicator. Pairs naturally with `SearchInput`.
 */
export const Select = forwardRef(SelectInner) as <T extends string>(
  props: SelectProps<T> & { ref?: Ref<HTMLSelectElement> },
) => ReturnType<typeof SelectInner>;
