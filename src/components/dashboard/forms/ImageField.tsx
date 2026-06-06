"use client";

import { useId } from "react";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
  placeholder?: string;
  /** Disable the Next/Image optimisation preview when the URL isn't whitelisted. */
  fallbackText?: string;
}

export function ImageField({
  label,
  value,
  onChange,
  hint,
  placeholder,
  fallbackText,
}: ImageFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
      </label>
      <input
        id={id}
        type="url"
        className="dash-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "https://…"}
      />
      {value ? (
        <div className="dash-image-preview">
          <span
            style={{
              width: 56,
              height: 56,
              borderRadius: 8,
              background: `url(${value}) center/cover no-repeat`,
              flexShrink: 0,
              border: "1px solid var(--color-outline-variant)",
            }}
            aria-hidden
          />
          <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>
            {value}
          </span>
          <button
            type="button"
            className="dash-btn dash-btn--sm"
            onClick={() => onChange("")}
          >
            Clear
          </button>
        </div>
      ) : (
        <div className="dash-image-preview">
          <span style={{ fontSize: 11 }}>{fallbackText ?? "No image set"}</span>
        </div>
      )}
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
