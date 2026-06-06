"use client";

import { useId } from "react";

interface SelectFieldProps<T extends string | number> {
  label: string;
  value: T;
  onChange: (next: T) => void;
  options: { value: T; label: string; hint?: string }[];
  hint?: string;
  rightHint?: string;
}

export function SelectField<T extends string | number>({
  label,
  value,
  onChange,
  options,
  hint,
  rightHint,
}: SelectFieldProps<T>) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
        {rightHint ? <span className="dash-label-hint">{rightHint}</span> : null}
      </label>
      <select
        id={id}
        className="dash-select"
        value={value as unknown as string | number}
        onChange={(e) => {
          const v = e.target.value;
          const match = options.find((o) => String(o.value) === v);
          if (match) onChange(match.value);
        }}
      >
        {options.map((opt) => (
          <option key={String(opt.value)} value={opt.value as unknown as string | number}>
            {opt.label}
          </option>
        ))}
      </select>
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
