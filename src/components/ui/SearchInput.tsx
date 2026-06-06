"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { HiOutlineMagnifyingGlass, HiOutlineXMark } from "react-icons/hi2";

export type SearchInputSize = "sm" | "md";

interface SearchInputProps {
  /** Controlled value. */
  value: string;
  /** Receives the new trimmed-or-not value. */
  onChange: (next: string) => void;
  /** Placeholder text. */
  placeholder?: string;
  /** Visual size — `md` is the default for toolbars. */
  size?: SearchInputSize;
  /** Accessible label; falls back to `placeholder`. */
  ariaLabel?: string;
  /** Auto-focus on mount. */
  autoFocus?: boolean;
  /** Optional extra class names. */
  className?: string;
  /** Disable the input and clear-button. */
  disabled?: boolean;
  /** Optional id override. */
  id?: string;
}

/**
 * Universal search field. Used by the blog index today; designed to drop into
 * any section that needs a filterable list (Work, Journey, etc.).
 *
 * - Magnifying-glass icon on the left.
 * - Clear (×) button on the right that appears only when there's a value.
 * - `Esc` clears the field, `×` and `Backspace` (when empty) blur.
 * - Square corners with subtle rounding (8px) — matches the design system.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onChange,
      placeholder = "Search…",
      size = "md",
      ariaLabel,
      autoFocus = false,
      className = "",
      disabled = false,
      id: idOverride,
    },
    forwardedRef,
  ) {
    const autoId = useId();
    const id = idOverride ?? autoId;
    const localRef = useRef<HTMLInputElement | null>(null);
    const setRef = useCallback(
      (node: HTMLInputElement | null) => {
        localRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef],
    );

    useEffect(() => {
      if (autoFocus) localRef.current?.focus();
    }, [autoFocus]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        if (value) {
          onChange("");
          e.preventDefault();
          e.stopPropagation();
        } else {
          localRef.current?.blur();
        }
      }
    };

    const sizeClass = size === "sm" ? "ui-search--sm" : "ui-search--md";
    const hasValue = value.length > 0;

    return (
      <div
        className={`ui-search ${sizeClass} ${className}`.trim()}
        data-disabled={disabled || undefined}
        data-has-value={hasValue || undefined}
      >
        <span className="ui-search-icon" aria-hidden>
          <HiOutlineMagnifyingGlass />
        </span>
        <input
          ref={setRef}
          id={id}
          type="search"
          role="searchbox"
          className="ui-search-input"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel ?? placeholder}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
        />
        {hasValue && !disabled ? (
          <button
            type="button"
            className="ui-search-clear"
            onClick={() => {
              onChange("");
              localRef.current?.focus();
            }}
            aria-label="Clear search"
            tabIndex={-1}
          >
            <HiOutlineXMark />
          </button>
        ) : null}
      </div>
    );
  },
);
