"use client";

import { useId } from "react";

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
}

export function ColorField({ label, value, onChange, hint }: ColorFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
      </label>
      <div className="dash-color-row">
        <span
          className="dash-color-swatch"
          style={{ background: value || "transparent" }}
          aria-hidden
        />
        <input
          id={id}
          type="color"
          className="dash-input dash-input--color"
          value={normaliseColor(value)}
          onChange={(e) => onChange(e.target.value)}
        />
        <input
          type="text"
          className="dash-input dash-input--mono"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
        />
      </div>
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}

function normaliseColor(value: string): string {
  if (!value) return "#000000";
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return value;
  return "#000000";
}
