"use client";

import { useId } from "react";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (next: number) => void;
  hint?: string;
  min?: number;
  max?: number;
  step?: number;
  rightHint?: string;
}

export function NumberField({
  label,
  value,
  onChange,
  hint,
  min,
  max,
  step = 1,
  rightHint,
}: NumberFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
        {rightHint ? <span className="dash-label-hint">{rightHint}</span> : null}
      </label>
      <input
        id={id}
        type="number"
        className="dash-input"
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const n = Number(e.target.value);
          onChange(Number.isFinite(n) ? n : 0);
        }}
        min={min}
        max={max}
        step={step}
      />
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
