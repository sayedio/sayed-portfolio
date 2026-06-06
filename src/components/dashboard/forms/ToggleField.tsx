"use client";

import { useId } from "react";

interface ToggleFieldProps {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
  hint?: string;
}

export function ToggleField({ label, value, onChange, hint }: ToggleFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-toggle" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="dash-toggle-track" />
        <span>{label}</span>
      </label>
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
