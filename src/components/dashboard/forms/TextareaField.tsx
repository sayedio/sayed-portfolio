"use client";

import { useId } from "react";

interface TextareaFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
  placeholder?: string;
  rows?: number;
  rightHint?: string;
  mono?: boolean;
}

export function TextareaField({
  label,
  value,
  onChange,
  hint,
  placeholder,
  rows = 4,
  rightHint,
  mono,
}: TextareaFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
        {rightHint ? <span className="dash-label-hint">{rightHint}</span> : null}
      </label>
      <textarea
        id={id}
        className={`dash-textarea${mono ? " dash-textarea--mono" : ""}`}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
